import { Route, Routes } from "react-router";
import { ROUTES as R } from "../constants/routes.constant";
import Home from "../pages/Home";
import Collection from "../pages/Collection";
import ProductDetails from "../pages/ProductDetails";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Checkout from "../pages/Checkout";
import ProtectedRoute from "./ProtectedRoute";

export default function AppRoute() {
  return (
    <Routes>
      <Route path={R.HOME} element={<Home />} />
      <Route element={<ProtectedRoute />}>
        <Route path={R.COLLECTION} element={<Collection />} />
        <Route path={R.PRODUCTDETAIL} element={<ProductDetails />} />
        <Route path={R.BUYNOW} element={<Checkout />} />
      </Route>
      <Route path={R.LOGIN} element={<Login />} />
      <Route path={R.REGISTER} element={<Register />} />

    </Routes>
  )
}
