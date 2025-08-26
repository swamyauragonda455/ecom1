export class Product {
  constructor(
    public id?: number,
    public name?: string,
    public category?: string,
    public description?: string,
    public price?: number
  ) {}
} //class have addition advantage than a interface beside maintaining the type shape it also allows to instantiate

//injectable ?dependency --observable -state change & publish
