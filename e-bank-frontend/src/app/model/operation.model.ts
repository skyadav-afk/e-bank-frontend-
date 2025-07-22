export interface OperationModel {
  id:            number;
  operationDate: Date;
  amount:        number;
  type:          Type;
  description:   Description;
  accountId:     string;
  customerName:  CustomerName;
}

export enum CustomerName {
  Ayoub = "Ayoub",
  Khalid = "Khalid",
  Yasmine = "Yasmine",
}

export enum Description {
  Credit = "Credit",
  Debit = "Debit",
}

export enum Type {
  Credit = "CREDIT",
  Debit = "DEBIT",
}
