export class ReturnValue extends Error {
  public value: any;

  constructor(value: any) {
    super(); // O 'message' não é importante aqui
    this.value = value;
  }
}