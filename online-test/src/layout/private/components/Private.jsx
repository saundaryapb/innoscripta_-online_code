import { Routes, Route } from "react-router";
import { Invoice } from "../../../pages";
 
const Private = () => {
   return (
      <Routes>
         {routes?.map((item) => (
            <Route key={item.name} path={item.path} element={item.element} />
         ))}
         <Route path={"/"} element={<Invoice />} />
         <Route path={"*"} element={<Invoice />} />
      </Routes>
   );
};

export default Private;
