import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Int "mo:core/Int";

module {
  type OldProduct = {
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
    createdAt : Int;
  };

  type Category = {
    id : Nat;
    name : Text;
  };

  type OldActor = {
    products : Map.Map<Nat, OldProduct>;
    categories : Map.Map<Nat, Category>;
  };

  type NewProduct = {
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

  type NewActor = {
    products : Map.Map<Nat, NewProduct>;
    categories : Map.Map<Nat, Category>;
  };

  public func run(old : OldActor) : NewActor {
    let newProducts = old.products.map<Nat, OldProduct, NewProduct>(
      func(_id, oldProduct) {
        let newCreatedAt = Int.abs(oldProduct.createdAt);
        { oldProduct with createdAt = newCreatedAt };
      }
    );
    { old with products = newProducts };
  };
};
