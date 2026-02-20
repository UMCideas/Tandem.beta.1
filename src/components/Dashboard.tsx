import { useState, useEffect } from 'react';
import {
  Activity, Users, Server, DollarSign, Shield,
  MoreHorizontal, CheckCircle, AlertTriangle, XCircle,
  Clock, Globe, Settings, LogOut, Megaphone, Image, Type, Link
} from 'lucide-react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Logo from './Logo';

const data = [
  { name: '00:00', load: 40 },
  { name: '04:00', load: 30 },
  { name: '08:00', load: 65 },
  { name: '12:00', load: 85 },
  { name: '16:00', load: 95 },
  { name: '20:00', load: 75 },
  { name: '24:00', load: 50 },
];

const transactions = [
  { id: '#TRX-88291', desc: 'Software Consulting', date: 'Oct 24, 10:42 AM', amount: '$1,299.00', status: 'Completed' },
  { id: '#TRX-88290', desc: 'Tandem Digital Services', date: 'Oct 24, 10:38 AM', amount: '$249.00', status: 'Completed' },
  { id: '#TRX-88289', desc: 'Cloud Infrastructure Fee', date: 'Oct 24, 10:15 AM', amount: '$5,000.00', status: 'Pending' },
  { id: '#TRX-88288', desc: 'Media Streaming Consult', date: 'Oct 24, 09:55 AM', amount: '$899.00', status: 'Failed' },
];

export default function Dashboard() {
  const [time, setTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('System Health');
  const [promoConfig, setPromoConfig] = useState(() => {
    const saved = localStorage.getItem('tandem_promo_config');
    return saved ? JSON.parse(saved) : {
      style: 1,
      label: 'OFERTA ANUAL LIMITADA',
      url: '#promo-checkout',
      text1: '¡Todo el Mundial en 4K!',
      text2: 'Aprovecha el Pack Completo.'
    };
  });
  const [nodes, setNodes] = useState({
    usEast: true,
    euCentral: true,
    apSouth: false,
  });

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-20 md:w-64 flex flex-col border-r border-white/10 bg-surface-dark/50 backdrop-blur-xl z-20 transition-all duration-300">
        <div className="h-20 flex items-center justify-center md:justify-start md:px-6 border-b border-white/5">
          <div className="md:hidden">
            <Logo className="scale-75" textClassName="hidden" />
          </div>
          <div className="hidden md:block">
            <Logo className="scale-75 origin-left" />
          </div>
        </div>

        <nav className="flex-1 py-8 flex flex-col gap-2 px-4 z-10">
          {[
            { icon: Activity, label: 'System Health' },
            { icon: Users, label: 'Users' },
            { icon: Server, label: 'Node Control' },
            { icon: DollarSign, label: 'Revenue' },
            { icon: Shield, label: 'Security' },
            { icon: Megaphone, label: 'Publicidad' },
          ].map((item) => {
            const isActive = activeTab === item.label;
            return (
              <button
                key={item.label}
                onClick={() => setActiveTab(item.label)}
                className={`flex items-center gap-4 p-3 rounded-xl transition-all group ${isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
              >
                <item.icon className={`w-6 h-6 ${isActive ? 'stroke-2' : 'stroke-1.5'}`} />
                <span className="hidden md:block font-medium text-sm">{item.label}</span>
                {isActive && (
                  <div className="hidden md:block ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(229,9,20,0.8)]" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button onClick={() => window.location.href = '/'} className="flex items-center gap-4 p-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 w-full transition-all">
            <LogOut className="w-6 h-6" />
            <span className="hidden md:block font-medium text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        {/* Background Gradient */}
        <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-surface-dark to-transparent pointer-events-none" />

        <div className="max-w-[1600px] mx-auto p-8 relative z-10">
          {/* Header */}
          <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="w-2 h-8 bg-primary rounded-sm" />
                <h2 className="text-xs font-bold tracking-[0.2em] text-primary uppercase">Infrastructure Admin</h2>
              </div>
              <h1 className="text-4xl font-bold text-white tracking-tight">
                Tandem TV <span className="font-light text-gray-500">Panel</span>
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="px-4 py-2 rounded-lg bg-surface-dark border border-white/10 flex items-center gap-3 shadow-lg">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                </span>
                <span className="text-xs font-bold text-gray-300 tracking-wider">SYSTEM LIVE</span>
              </div>
              <div className="px-4 py-2 rounded-lg bg-surface-dark border border-white/10 flex items-center gap-3 shadow-lg text-gray-300">
                <Clock className="w-4 h-4" />
                <span className="text-xs font-mono font-bold">{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>
          </header>

          {activeTab === 'System Health' ? (
            <>
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
                {[
                  { label: 'Active Streams', value: '428,931', trend: '+12%', icon: Activity, color: 'text-green-500' },
                  { label: 'Total Revenue', value: '$1.2M', sub: '/ 45.2 BTC', icon: DollarSign, color: 'text-white' },
                  { label: 'System Uptime', value: '99.9%', status: 'Stable', icon: Server, color: 'text-green-500' },
                  { label: 'New Licenses', value: '1,024', trend: '+84', icon: Users, color: 'text-green-500' },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-surface-dark/50 border border-white/10 p-6 rounded-2xl hover:border-white/20 transition-all group"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-black rounded-xl text-gray-400 group-hover:text-primary transition-colors">
                        <stat.icon className="w-6 h-6" />
                      </div>
                      {stat.trend && (
                        <span className={`text-xs font-bold flex items-center gap-1 ${stat.color}`}>
                          <Activity className="w-3 h-3" /> {stat.trend}
                        </span>
                      )}
                      {stat.status && (
                        <span className={`text-xs font-bold ${stat.color}`}>{stat.status}</span>
                      )}
                    </div>
                    <h3 className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">{stat.label}</h3>
                    <div className="flex items-baseline gap-2">
                      <p className="text-3xl font-black text-white">{stat.value}</p>
                      {stat.sub && <span className="text-xs text-gray-500 font-mono">{stat.sub}</span>}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Main Dashboard Content */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Map & Chart Section */}
                <div className="xl:col-span-2 flex flex-col gap-8">
                  {/* Map Placeholder */}
                  <div className="bg-surface-dark border border-white/10 rounded-2xl p-1 relative overflow-hidden h-[400px] group">
                    <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover bg-center opacity-10 invert" />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-transparent to-transparent" />

                    <div className="absolute top-6 left-6 z-10">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Globe className="w-5 h-5 text-primary" />
                        Global Infrastructure Monitor
                      </h3>
                      <p className="text-gray-500 text-xs mt-1 ml-7">Real-time Node Latency & Load</p>
                    </div>

                    {/* Map Points */}
                    <div className="absolute top-[35%] left-[25%]">
                      <div className="relative group/point cursor-pointer">
                        <div className="w-3 h-3 bg-primary rounded-full animate-pulse shadow-[0_0_15px_rgba(229,9,20,0.8)]" />
                        <div className="absolute -top-1 -left-1 w-5 h-5 bg-primary/30 rounded-full animate-ping" />
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-black/90 border border-white/10 px-3 py-2 rounded-lg min-w-[120px] opacity-0 group-hover/point:opacity-100 transition-opacity pointer-events-none">
                          <div className="text-white text-xs font-bold mb-1">US-East Cluster</div>
                          <div className="w-full bg-gray-800 h-1 rounded-full mb-1"><div className="bg-primary h-1 rounded-full w-[80%]" /></div>
                          <div className="text-[10px] text-gray-400 flex justify-between"><span>Load</span> <span>80%</span></div>
                        </div>
                      </div>
                    </div>

                    <div className="absolute top-[30%] left-[48%]">
                      <div className="relative group/point cursor-pointer">
                        <div className="w-3 h-3 bg-white rounded-full shadow-[0_0_10px_white]" />
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-black/90 border border-white/10 px-3 py-2 rounded-lg min-w-[120px] opacity-0 group-hover/point:opacity-100 transition-opacity pointer-events-none">
                          <div className="text-white text-xs font-bold mb-1">EU-Central Cluster</div>
                          <div className="w-full bg-gray-800 h-1 rounded-full mb-1"><div className="bg-green-500 h-1 rounded-full w-[40%]" /></div>
                          <div className="text-[10px] text-gray-400 flex justify-between"><span>Load</span> <span>40%</span></div>
                        </div>
                      </div>
                    </div>

                    {/* Chart Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/80 to-transparent p-4">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                          <defs>
                            <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#E50914" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#E50914" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <Area type="monotone" dataKey="load" stroke="#E50914" fillOpacity={1} fill="url(#colorLoad)" strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Transactions Table */}
                  <div className="bg-surface-dark border border-white/10 rounded-2xl p-8 overflow-hidden">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-xl font-bold text-white">Recent Transactions</h3>
                      <button className="text-gray-500 hover:text-white text-xs font-bold uppercase tracking-wider transition-colors">View All Report</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-white/10 text-gray-500 text-xs uppercase tracking-wider">
                            <th className="pb-4 font-bold pl-2">Transaction ID</th>
                            <th className="pb-4 font-bold">Descriptor</th>
                            <th className="pb-4 font-bold">Date</th>
                            <th className="pb-4 font-bold">Amount</th>
                            <th className="pb-4 font-bold">Status</th>
                            <th className="pb-4 font-bold text-right pr-2">Action</th>
                          </tr>
                        </thead>
                        <tbody className="text-sm text-gray-300">
                          {transactions.map((trx) => (
                            <tr key={trx.id} className="group hover:bg-white/5 transition-colors border-b border-white/5 last:border-0">
                              <td className="py-4 pl-2 font-mono text-gray-400 group-hover:text-primary transition-colors">{trx.id}</td>
                              <td className="py-4 font-medium text-white">
                                {trx.desc}
                                <span className="block text-[10px] text-gray-500 uppercase tracking-wide mt-0.5">License Renewal</span>
                              </td>
                              <td className="py-4 text-gray-400">{trx.date}</td>
                              <td className="py-4 font-bold text-white">{trx.amount}</td>
                              <td className="py-4">
                                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase border ${trx.status === 'Completed' ? 'bg-green-900/20 text-green-500 border-green-900/30' :
                                  trx.status === 'Pending' ? 'bg-yellow-900/20 text-yellow-500 border-yellow-900/30' :
                                    'bg-red-900/20 text-red-500 border-red-900/30'
                                  }`}>
                                  {trx.status}
                                </span>
                              </td>
                              <td className="py-4 text-right pr-2">
                                <button className="text-gray-500 hover:text-white transition-colors">
                                  <MoreHorizontal className="w-5 h-5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Right Column: Xtream Code & Node Control */}
                <div className="flex flex-col gap-8">
                  {/* Xtream Activation Code Widget */}
                  <div className="bg-surface-dark border border-white/10 rounded-2xl p-6 flex flex-col justify-between group hover:border-primary/30 transition-all relative overflow-hidden min-h-[200px]">
                    <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity rotate-12">
                      <Shield className="w-32 h-32 text-primary" />
                    </div>

                    <div>
                      <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Shield className="w-4 h-4 text-primary" />
                        Xtream Activation Code
                      </h3>
                      <div className="bg-black/50 border border-white/5 rounded-xl p-4 flex items-center justify-between mb-2 relative z-10">
                        <code className="text-xl md:text-2xl font-mono font-bold text-white tracking-widest">
                          XT-8829-X92
                        </code>
                        <button className="text-gray-400 hover:text-white transition-colors">
                          <CheckCircle className="w-5 h-5" />
                        </button>
                      </div>
                      <p className="text-xs text-gray-500">Expires in 29 days</p>
                    </div>

                    <div className="mt-6 relative z-10">
                      <div className="w-full bg-gray-800 h-1.5 rounded-full mb-2 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '85%' }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="bg-primary h-full rounded-full"
                        />
                      </div>
                      <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-gray-500">
                        <span>Usage</span>
                        <span>85%</span>
                      </div>
                    </div>
                  </div>

                  {/* Node Control Panel */}
                  <div className="bg-surface-dark border border-white/10 rounded-2xl p-6 flex flex-col flex-1">
                    <div className="flex justify-between items-center mb-8">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Server className="w-5 h-5 text-gray-400" />
                        Node Control
                      </h3>
                      <span className="text-[10px] bg-primary text-white px-2 py-0.5 rounded uppercase font-bold shadow-lg shadow-primary/20">Admin</span>
                    </div>

                    <div className="flex flex-col gap-4 flex-1">
                      {[
                        { id: 'usEast', label: 'US-East Primary', sub: 'Cluster A', active: nodes.usEast },
                        { id: 'euCentral', label: 'EU-Central Backup', sub: 'Cluster B', active: nodes.euCentral },
                        { id: 'apSouth', label: 'AP-South Relay', sub: 'Maintenance', active: nodes.apSouth, warning: true },
                      ].map((node) => (
                        <div key={node.id} className="flex items-center justify-between p-4 bg-black/40 rounded-xl border border-white/5 hover:border-white/10 transition-all group">
                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${node.warning ? 'bg-yellow-900/10 text-yellow-500' : 'bg-neutral-800 text-gray-400 group-hover:text-white'
                              }`}>
                              {node.warning ? <AlertTriangle className="w-5 h-5" /> : <Server className="w-5 h-5" />}
                            </div>
                            <div>
                              <div className="text-sm font-bold text-white">{node.label}</div>
                              <div className={`text-[10px] uppercase tracking-wide font-bold ${node.warning ? 'text-yellow-500' : 'text-gray-500'}`}>
                                {node.sub}
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={() => setNodes(prev => ({ ...prev, [node.id]: !prev[node.id as keyof typeof nodes] }))}
                            className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${node.active ? 'bg-primary' : 'bg-gray-700'
                              }`}
                          >
                            <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-300 ${node.active ? 'translate-x-6' : 'translate-x-0'
                              }`} />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="mt-auto pt-6">
                      <button className="w-full py-4 bg-white hover:bg-gray-200 text-black font-bold uppercase text-xs tracking-widest rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg">
                        <Settings className="w-4 h-4" /> Deploy New Node
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : activeTab === 'Publicidad' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col gap-8 max-w-4xl pb-12"
            >
              <div className="bg-surface-dark border border-white/10 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-white flex items-center gap-3 mb-8">
                  <div className="p-3 bg-primary/10 rounded-xl">
                    <Megaphone className="w-6 h-6 text-primary" />
                  </div>
                  Configuración de Publicidad (Hero Banner)
                </h3>

                {/* Banner Previes */}
                <div className="p-8 bg-black/60 rounded-xl border border-white/5 flex flex-col gap-10 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
                  <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                      <Image className="w-4 h-4" /> Tipología de Anuncios
                    </h4>
                  </div>

                  <div className="flex flex-col gap-8 md:flex-row md:items-stretch md:gap-8">
                    {/* Style 1: Small Corner Banner */}
                    <div className={`flex flex-col gap-3 flex-1 p-4 rounded-2xl border-2 transition-all cursor-pointer ${promoConfig.style === 1 ? 'border-primary bg-primary/5 shadow-[0_0_30px_-10px_rgba(229,9,20,0.3)]' : 'border-transparent hover:border-white/10 hover:bg-white/5'}`} onClick={() => setPromoConfig({ ...promoConfig, style: 1 })}>
                      <span className="text-[10px] text-gray-500 font-mono text-center mb-2">ESTILO 1 (Bloque Oscuro)</span>
                      <div className="flex justify-center flex-1 items-center transform scale-75 origin-center">
                        <div className="bg-gradient-to-b from-primary to-primary-hover p-[1px] rounded-xl shadow-[0_10px_30px_-10px_rgba(229,9,20,0.5)] w-full max-w-[280px]">
                          <div className="bg-[#150202] px-6 py-6 rounded-xl flex flex-col items-center text-center border border-primary/30 justify-center min-h-[160px]">
                            <span className="text-primary font-extrabold text-[10px] uppercase tracking-widest mb-4 flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                              {promoConfig.label}
                            </span>
                            <h4 className="text-white font-black text-2xl leading-tight mb-2">
                              {promoConfig.text1}
                            </h4>
                            <p className="text-gray-400 font-normal text-xs">
                              {promoConfig.text2}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Style 2: Medium Vertical Banner */}
                    <div className={`flex flex-col gap-3 flex-1 p-4 rounded-2xl border-2 transition-all cursor-pointer ${promoConfig.style === 2 ? 'border-primary bg-primary/5 shadow-[0_0_30px_-10px_rgba(229,9,20,0.3)]' : 'border-transparent hover:border-white/10 hover:bg-white/5'}`} onClick={() => setPromoConfig({ ...promoConfig, style: 2 })}>
                      <span className="text-[10px] text-gray-500 font-mono text-center mb-2">ESTILO 2 (Bloque Primario)</span>
                      <div className="flex justify-center flex-1 items-center transform scale-75 origin-center">
                        <div className="bg-primary p-6 rounded-xl shadow-[0_15px_40px_-5px_rgba(229,9,20,0.6)] border border-white/20 w-full max-w-[280px] flex flex-col items-center text-center">
                          <span className="bg-black/80 px-2 py-1.5 rounded text-white font-black text-[8px] uppercase tracking-widest mb-4 flex items-center gap-1 border border-white/10">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                            {promoConfig.label}
                          </span>
                          <div className="bg-black/20 p-3 rounded-lg mb-4 w-full border border-black/10">
                            <h3 className="text-white font-black text-xl leading-none uppercase">
                              {promoConfig.text1}
                            </h3>
                          </div>
                          <p className="text-white/80 font-medium text-xs mb-4">
                            {promoConfig.text2}
                          </p>
                          <span className="bg-white text-black text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-lg w-full">Suscribirse</span>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Banner Preview */}
                <div className="p-8 rounded-xl border border-white/5 flex flex-col gap-6 relative overflow-hidden min-h-[250px] items-center justify-center">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
                  <h4 className="absolute top-6 left-6 text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                    <Image className="w-4 h-4" /> Vista Previa en Vivo
                  </h4>

                  <div className="flex justify-center w-full mt-4 transition-all duration-500">
                    {promoConfig.style === 1 && (
                      <a href={promoConfig.url} onClick={(e) => e.preventDefault()} className="bg-gradient-to-b from-primary to-primary-hover p-[1px] rounded-xl shadow-[0_10px_30px_-10px_rgba(229,9,20,0.5)] transition-all cursor-default group w-full max-w-[320px] flex flex-col justify-center">
                        <div className="bg-[#150202] px-6 py-8 rounded-xl flex flex-col items-center text-center border border-primary/30 h-full justify-center">
                          <span className="text-primary font-extrabold text-[10px] uppercase tracking-widest mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                            {promoConfig.label}
                          </span>
                          <h4 className="text-white font-black text-3xl leading-tight mb-3">
                            {promoConfig.text1}
                          </h4>
                          <p className="text-gray-400 font-normal text-sm">
                            {promoConfig.text2}
                          </p>
                        </div>
                      </a>
                    )}

                    {promoConfig.style === 2 && (
                      <a href={promoConfig.url} onClick={(e) => e.preventDefault()} className="bg-primary p-8 rounded-xl shadow-[0_15px_40px_-5px_rgba(229,9,20,0.6)] transition-all cursor-default group border border-white/20 w-full max-w-[320px] flex flex-col items-center text-center">
                        <span className="bg-black/80 px-3 py-1.5 rounded text-white font-black text-[10px] uppercase tracking-widest mb-6 flex items-center gap-2 border border-white/10">
                          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                          {promoConfig.label}
                        </span>
                        <div className="bg-black/20 p-4 rounded-lg mb-6 w-full border border-black/10">
                          <h3 className="text-white font-black text-3xl leading-none uppercase drop-shadow-md">
                            {promoConfig.text1}
                          </h3>
                        </div>
                        <p className="text-white/90 font-medium text-base mb-8">
                          {promoConfig.text2}
                        </p>
                        <span className="bg-white text-black text-sm font-bold uppercase tracking-widest px-8 py-3 rounded-lg w-full">Suscribirse Ahora</span>
                      </a>
                    )}

                  </div>
                </div>

                {/* Form */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                      <Type className="w-3 h-3 text-primary" /> Etiqueta Superior
                    </label>
                    <input type="text" value={promoConfig.label} onChange={(e) => setPromoConfig({ ...promoConfig, label: e.target.value })} className="bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary/50 transition-colors" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                      <Link className="w-3 h-3 text-primary" /> Enlace Destino (URL o #ID)
                    </label>
                    <input type="text" value={promoConfig.url} onChange={(e) => setPromoConfig({ ...promoConfig, url: e.target.value })} className="bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary/50 transition-colors font-mono text-sm" />
                  </div>

                  <div className="col-span-1 md:col-span-2 flex flex-col gap-2 mt-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                      <Type className="w-3 h-3 text-primary" /> Texto Principal Línea 1
                    </label>
                    <input type="text" value={promoConfig.text1} onChange={(e) => setPromoConfig({ ...promoConfig, text1: e.target.value })} className="bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary/50 transition-colors font-bold" />
                  </div>

                  <div className="col-span-1 md:col-span-2 flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                      <Type className="w-3 h-3 text-primary" /> Texto Secundario Línea 2
                    </label>
                    <input type="text" value={promoConfig.text2} onChange={(e) => setPromoConfig({ ...promoConfig, text2: e.target.value })} className="bg-black/50 border border-white/10 rounded-lg p-3 text-gray-300 focus:outline-none focus:border-primary/50 transition-colors" />
                  </div>
                </div>

                <div className="flex justify-end mt-4 pt-6 border-t border-white/5">
                  <button
                    onClick={() => {
                      localStorage.setItem('tandem_promo_config', JSON.stringify(promoConfig));
                      alert('¡Configuración de publicidad guardada y activa en portada!');
                    }}
                    className="bg-primary hover:bg-primary-hover text-white px-8 py-3.5 rounded-lg font-bold flex items-center gap-2 transition-transform hover:scale-105 shadow-[0_0_15px_-3px_rgba(229,9,20,0.5)] text-sm group"
                  >
                    <CheckCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    Aplicar Cambios Publicados
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center border border-white/5 rounded-2xl bg-surface-dark/20 backdrop-blur-sm">
              <div className="p-4 bg-white/5 rounded-2xl mb-4 text-gray-500">
                <Settings className="w-8 h-8 animate-[spin_4s_linear_infinite]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Módulo en Desarrollo</h3>
              <p className="text-gray-500 max-w-md">La pestaña de <span className="text-primary">{activeTab}</span> se agregará en la próxima actualización del panel de control.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
