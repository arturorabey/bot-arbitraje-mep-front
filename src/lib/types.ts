export type MepPrice = {
  ticker: string, bid: number, ask: number
}
export type Order = {
  ticker: string;
  action: string;
  quantity: number;
  price: number;
  cost: number;
};

export type StrategyResponseData = {
  ordered_mep_bid: MepPrice[];
  ordered_mep_ask: MepPrice[];
  orders_list: Order[];
  ars: number;
  usd: number;
};

export type OrdersListMessage = {
  type: "orders_list";
  data: Order[];
};

export type StrategyResponseMessage = {
  type: "strategy_response";
  data: StrategyResponseData;
};

export type WebSocketMessage = OrdersListMessage | StrategyResponseMessage;