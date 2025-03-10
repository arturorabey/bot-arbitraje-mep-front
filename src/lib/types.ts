export type MepRow = {
  ticker: string, bid: number, ask: number
}
export type Order = {
  ticker: string;
  action: string;
  quantity: number;
  price: number;
  total: number;
};