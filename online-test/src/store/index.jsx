import { combineReducers, createStore } from "redux";

const rootReducer = combineReducers({
    // invoice invoiceReducer,
    // transactions: transactionsReducer
})

const store = createStore(rootReducer)

export default store;