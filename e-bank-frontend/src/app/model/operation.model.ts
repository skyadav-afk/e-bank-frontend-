export interface OperationModel {
  id:            number;
  operationDate: Date;
  amount:        number;
  type:          Type;
  description:   string;
  accountId:     string;
  customerName:  string;
}

export enum Type {
  Credit = "CREDIT",
  Debit = "DEBIT",
}
