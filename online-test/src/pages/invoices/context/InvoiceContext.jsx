const { createContext, useReducer, useContext } = require("react");

const initialState = {
   data: {},
};

const invoiceReducer = (state, action) => {
   // based on switch case state will be updated accodingly
};

const InvoiceContext = createContext();

export const InvoiceProvider = ({ children }) => {
   const [state, disptach] = useReducer(invoiceReducer, initialState);

   const value = {
      state,
      disptach,
   };

   return <InvoiceContext.Provider value={value}>{children}</InvoiceContext.Provider>;
};

export const useInvoiceContext = useContext(InvoiceContext);