import { useEffect, useState } from "react";
import axios from "axios";
import {
 BarChart,
 Bar,
 XAxis,
 YAxis,
 Tooltip,
 ResponsiveContainer,
 PieChart,
 Pie,
 Cell,
 Legend,
 LineChart,
 Line
} from "recharts";
import "../styles/dashboard.css";

const COLORS = ["#4f46e5", "#22c55e", "#f97316"];

export default function AdminDashboard(){

const [stats,setStats] = useState({
users:0,
orders:0,
revenue:0,
products:0
});

const [orders,setOrders] = useState([]);
const [products,setProducts] = useState([]);
const [monthlyData,setMonthlyData] = useState([]);
const [pieData,setPieData] = useState([]);
const [topProducts,setTopProducts] = useState([]);
const [loading,setLoading] = useState(true);

useEffect(()=>{
 fetchDashboard();
},[]);

const fetchDashboard = async()=>{

try{

const token = localStorage.getItem("token");

const headers = {
 Authorization:`Bearer ${token}`
};

const usersRes = await axios.get(
"http://localhost:5000/api/auth/users",{headers}
).catch(()=>({data:[]}));

const ordersRes = await axios.get(
"http://localhost:5000/api/orders",{headers}
);

const productsRes = await axios.get(
"http://localhost:5000/api/products",{headers}
);

const users = usersRes.data || [];
const orders = ordersRes.data || [];
const products = productsRes.data || [];

setOrders(orders);
setProducts(products);

/* TOTAL REVENUE */

const revenue = orders.reduce((acc,o)=>acc+(o.total||0),0);

/* STATUS COUNTS */

const completed = orders.filter(o=>o.status==="Completed").length;
const pending = orders.filter(o=>o.status==="Pending").length;
const cancelled = orders.filter(o=>o.status==="Cancelled").length;

setPieData([
{name:"Completed",value:completed},
{name:"Pending",value:pending},
{name:"Cancelled",value:cancelled}
]);

/* MONTHLY REVENUE */

const months = {};

orders.forEach(order=>{
 const date = new Date(order.createdAt);
 const month = date.toLocaleString("default",{month:"short"});

 if(!months[month]) months[month]=0;
 months[month]+=order.total;
});

const monthData = Object.keys(months).map(m=>({
month:m,
revenue:months[m]
}));

setMonthlyData(monthData);

/* LOW STOCK PRODUCTS */

const lowStock = products.filter(p=>p.stock < 10);

/* TOP SELLING PRODUCTS */

const productSales = {};

orders.forEach(order=>{
 const name = order.product?.name;

 if(!productSales[name]) productSales[name]=0;

 productSales[name]+=order.quantity;
});

const top = Object.keys(productSales).map(p=>({
name:p,
sales:productSales[p]
}));

setTopProducts(top.slice(0,5));

setStats({
users:users.length,
orders:orders.length,
revenue,
products:products.length
});

}catch(err){

console.error(err);

}finally{
setLoading(false);
}

};

if(loading) return <h2 style={{textAlign:"center"}}>Loading Dashboard...</h2>;

return(

<div className="dashboard">

<h2>Admin Dashboard</h2>

{/* KPI CARDS */}

<div className="dashboard-cards">

<div className="stat-card blue">
<h3>Total Users</h3>
<p>{stats.users}</p>
</div>

<div className="stat-card green">
<h3>Total Orders</h3>
<p>{stats.orders}</p>
</div>

<div className="stat-card orange">
<h3>Total Revenue</h3>
<p>₹{stats.revenue}</p>
</div>

<div className="stat-card purple">
<h3>Total Products</h3>
<p>{stats.products}</p>
</div>

</div>


{/* CHART SECTION */}

<div className="charts-container">

  {/* MONTHLY REVENUE GRAPH */}
  <div className="chart-box">

    <h3>Monthly Revenue</h3>

    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={monthlyData}>
        <XAxis dataKey="month"/>
        <YAxis/>
        <Tooltip/>
        <Line type="monotone" dataKey="revenue" stroke="#4f46e5"/>
      </LineChart>
    </ResponsiveContainer>

  </div>


  {/* ORDER STATUS */}
  <div className="chart-box">

    <h3>Order Status</h3>

    <ResponsiveContainer width="100%" height={300}>
      <PieChart>

        <Pie
          data={pieData}
          dataKey="value"
          outerRadius={100}
          label
        >
          {pieData.map((entry,index)=>(
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>

        <Tooltip/>
        <Legend/>

      </PieChart>
    </ResponsiveContainer>

  </div>

</div>


{/* RECENT ORDERS */}

<div className="table-box">

<h3>Recent Orders</h3>

<table>

<thead>
<tr>
<th>Customer</th>
<th>Product</th>
<th>Qty</th>
<th>Total</th>
<th>Status</th>
</tr>
</thead>

<tbody>

{orders.slice(0,5).map(order=>(

<tr key={order._id}>
<td>{order.customer}</td>
<td>{order.product?.name}</td>
<td>{order.quantity}</td>
<td>₹{order.total}</td>
<td>{order.status}</td>
</tr>

))}

</tbody>

</table>

</div>


{/* LOW STOCK */}

<div className="table-box">

<h3>Low Stock Products</h3>

<table>

<thead>
<tr>
<th>Product</th>
<th>Stock</th>
</tr>
</thead>

<tbody>

{products.filter(p=>p.stock<10).map(p=>(

<tr key={p._id}>
<td>{p.name}</td>
<td style={{color:"red"}}>{p.stock}</td>
</tr>

))}

</tbody>

</table>

</div>


{/* TOP PRODUCTS */}

<div className="chart-box">

<h3>Top Selling Products</h3>

<ResponsiveContainer width="100%" height={300}>
<BarChart data={topProducts}>
<XAxis dataKey="name"/>
<YAxis/>
<Tooltip/>
<Bar dataKey="sales" fill="#22c55e"/>
</BarChart>
</ResponsiveContainer>

</div>


</div>

);
}