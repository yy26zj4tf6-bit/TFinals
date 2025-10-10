
export type TrailerRow = { id: number; store: string; trailer: string; status: "Open" | "H" | "SL"; lane?: number | string; mustShip?: boolean; stops?: string[] };
export type Batch = { id: number; status: "Open" | "Closed"; openDate: string; trailers: TrailerRow[] };

export const BATCHES: Batch[] = [
  { id: 121, status: "Closed", openDate: "2025-10-01T08:05:00Z", trailers: [] },
  { id: 122, status: "Closed", openDate: "2025-10-01T09:10:00Z", trailers: [] },
  { id: 123, status: "Open", openDate: "2025-10-03T12:30:00Z", trailers: [
    { id: 1, store: "0488", trailer: "TR12345", status: "SL", mustShip: true, lane: 6 },
    { id: 2, store: "0514", trailer: "TR22331", status: "H", mustShip: false, lane: 5 },
    { id: 3, store: "0602", trailer: "TR99870", status: "Open", mustShip: true, lane: 7 }
  ]},
  { id: 124, status: "Closed", openDate: "2025-10-02T07:50:00Z", trailers: [] },
  { id: 125, status: "Closed", openDate: "2025-10-02T09:22:00Z", trailers: [] },
  { id: 126, status: "Open", openDate: "2025-10-04T06:30:00Z", trailers: [
    { id: 1, store: "0488", trailer: "TR126-01", status: "Open", mustShip: true, stops: ["0488","0514","0604"], lane: 6 },
    { id: 2, store: "0836", trailer: "TR126-02", status: "H", mustShip: false, stops: ["0836"], lane: 5 }
  ]}
];
