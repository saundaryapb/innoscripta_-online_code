import { Private } from "../layout";

const Navigation = () => {
   const isAuth = false;

   return isAuth ? <Private /> : <div>You are not logged in</div>
};

export default Navigation;
