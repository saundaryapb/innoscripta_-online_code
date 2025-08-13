import { Invoice, Transactions } from "../../pages";

export const routes = [
    {
        path: "/invoices",
        name: "Invoice",
        element: <Invoice />
    },
       {
        path: "/transactions",
        name: "Transactions",
        element: <Transactions />
    }
]