interface AccountData {
  type: 'income' | 'expense';
  name: string;
  price: number;
  date: Date;
}

export default AccountData;
