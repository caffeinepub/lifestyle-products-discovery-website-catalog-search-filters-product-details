import Text "mo:core/Text";
import Array "mo:core/Array";
import Map "mo:core/Map";
import List "mo:core/List";
import Int "mo:core/Int";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Migration "migration";

(with migration = Migration.run)
actor {
  type Product = {
    id : Nat;
    name : Text;
    brand : Text;
    price : Float;
    currency : Text;
    categoryId : Nat;
    tags : [Text];
    description : Text;
    imageUrl : Text;
    rating : ?Float;
    createdAt : Nat;
  };

  module Product {
    public func compare(a : Product, b : Product) : Order.Order {
      if (a.createdAt < b.createdAt) { #greater } else if (a.createdAt > b.createdAt) { #less } else {
        Text.compare(a.name, b.name);
      };
    };
  };

  type Category = {
    id : Nat;
    name : Text;
  };

  type PriceRange = {
    min : Float;
    max : Float;
  };

  let pageSize = 10;

  let products = Map.empty<Nat, Product>();
  let categories = Map.empty<Nat, Category>();

  type ProductWithCategoryName = {
    id : Nat;
    name : Text;
    brand : Text;
    price : Float;
    currency : Text;
    category : Text;
    tags : [Text];
    description : Text;
    imageUrl : Text;
    rating : ?Float;
    createdAt : Nat;
  };

  module ProductWithCategoryName {
    public func compare(a : ProductWithCategoryName, b : ProductWithCategoryName) : Order.Order {
      if (a.createdAt < b.createdAt) { #greater } else if (a.createdAt > b.createdAt) { #less } else {
        Text.compare(a.name, b.name);
      };
    };
  };

  public shared ({ caller }) func addProduct(product : Product) : async () {
    if (products.containsKey(product.id)) { Runtime.trap("Product ID is already used.") };
    products.add(product.id, product);
  };

  public shared ({ caller }) func addCategory(category : Category) : async () {
    if (categories.containsKey(category.id)) { Runtime.trap("Category ID is already used.") };
    categories.add(category.id, category);
  };

  public query ({ caller }) func getCategories() : async [Category] {
    categories.values().toArray();
  };

  public query ({ caller }) func getProducts(pageNumber : Nat) : async [ProductWithCategoryName] {
    let allProducts = products.values().toArray();
    let startIndex = pageNumber * pageSize;
    if (startIndex >= allProducts.size()) { return [] };
    let pagedProducts = allProducts.sliceToArray(startIndex, Int.min(allProducts.size().toInt(), (pageNumber + 1) * pageSize).toNat());
    let categoryMap = categories;
    pagedProducts.map(
      func(p) {
        {
          p with category = switch (categoryMap.get(p.categoryId)) {
            case (null) { "Unknown" };
            case (?cat) { cat.name };
          }
        };
      }
    );
  };

  public query ({ caller }) func getProductWithCategory(productId : Nat) : async ProductWithCategoryName {
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) {
        let categoryName = switch (categories.get(product.categoryId)) {
          case (null) { "Unknown" };
          case (?category) { category.name };
        };
        {
          product with category = categoryName
        };
      };
    };
  };

  public query ({ caller }) func searchProducts(
    queryText : Text,
    categoryId : ?Nat,
    tags : [Text],
    priceRange : ?PriceRange
  ) : async [ProductWithCategoryName] {
    products.values().toArray().filter(
      func(product) {
        let matchesQuery = product.name.contains(#text queryText) or product.brand.contains(#text queryText) or product.description.contains(#text queryText);

        let matchesCategory = switch (categoryId) {
          case (null) { true };
          case (?catId) { product.categoryId == catId };
        };

        let matchesTags = tags.isEmpty() or tags.any(
          func(tag) {
            product.tags.any(func(productTag) { tag == productTag });
          }
        );

        let matchesPrice = switch (priceRange) {
          case (null) { true };
          case (?range) {
            product.price >= range.min and product.price <= range.max
          };
        };

        matchesQuery and matchesCategory and matchesTags and matchesPrice;
      }
    ).sort().map(
      func(product) {
        let categoryName = switch (categories.get(product.categoryId)) {
          case (null) { "Unknown" };
          case (?category) { category.name };
        };
        {
          product with category = categoryName
        };
      }
    );
  };
};
