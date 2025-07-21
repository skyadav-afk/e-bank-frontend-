export interface AccountDetails {
  customerName:         string;
  accountId:            string;
  accountType:          string;
  status:               string;
  createdAt:            Date;
  balance:              number;
  currentPage:          number;
  totalPages:           number;
  pageSize:             number;
  accountOperationDTOs: AccountOperation[];
}

export interface AccountOperation {
  id:            number;
  operationDate: Date;
  amount:        number;
  type:          string;
  description:   string;
}

export interface AccountModel {
  id:            string;
  balance:       number;
  createdAt:     Date;
  status:        string;
  customerDTO:   CustomerDTO;
  accountType:   string;
  interestRate?: number;
  overdraft?:    number;
}

export interface CustomerDTO {
  id:    number;
  name:  string;
  email: string;
}
