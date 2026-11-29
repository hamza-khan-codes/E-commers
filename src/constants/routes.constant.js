const ROUTES = {
    HOME: "/E-commers/",
    BUYNOW: "/E-commers/user/buynow/:productId",
    BUYNOWFN: (id) =>`/E-commers/user/buynow/${id}`,
    COLLECTION: "/E-commers/user/collection",
    LOGIN: "/E-commers/user/login",
    REGISTER: "/E-commers/user/register",
    PRODUCTDETAIL:"/E-commers/user/productdetail/:productId",
    PRODUCTDETAILFN: (id) => `/E-commers/user/productdetail/${id}`
}


export {ROUTES}


