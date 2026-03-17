import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem('access');
      try {
        const res = await axios.get('http://127.0.0.1:8000/api/my-orders/', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        setOrders(res.data);
      } catch (err) {
        console.error("Orders fetch error", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div className="py-20 text-center uppercase text-[10px] tracking-widest opacity-50">Loading History...</div>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-10">Order History</h2>
      
      {orders.length === 0 ? (
        <div className="py-20 border border-white/5 rounded-3xl text-center opacity-30 italic uppercase text-xs">No orders yet. Start your drip journey.</div>
      ) : (
        <div className="space-y-8">
          {orders.map(order => (
            <div key={order.id} className="bg-white/5 border border-white/10 rounded-3xl p-6 overflow-hidden">
              <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
                <div>
                  <p className="text-[10px] text-gray-500 uppercase font-bold">Order ID</p>
                  <p className="font-black italic">#{order.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-500 uppercase font-bold">Status</p>
                  <p className="text-purple-500 font-black italic uppercase text-xs">{order.status}</p>
                </div>
              </div>

              <div className="space-y-4">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-center">
                    <img src={`http://127.0.0.1:8000${item.product_image}`} className="w-12 h-16 object-cover rounded-lg" alt="" />
                    <div>
                      <h4 className="text-[11px] font-black uppercase">{item.product_title}</h4>
                      <p className="text-[10px] text-gray-500 uppercase font-bold">Qty: {item.quantity} | Size: {item.size}</p>
                    </div>
                    <p className="ml-auto text-xs font-black italic">₹{item.price}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-end">
                 <p className="text-[10px] text-gray-500">{new Date(order.created_at).toLocaleDateString()}</p>
                 <p className="text-xl font-black italic text-white">₹{order.total_price}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}