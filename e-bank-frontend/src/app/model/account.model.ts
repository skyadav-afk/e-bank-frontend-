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
