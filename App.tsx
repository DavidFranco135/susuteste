
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Rentals from './pages/Rentals';
import Financial from './pages/Financial';
import Staff from './pages/Staff';
import AppSettings from './pages/AppSettings';
import Availability from './pages/Availability';
import CustomersPage from './pages/CustomersPage';
import BudgetsPage from './pages/BudgetsPage';
import DocumentsPage from './pages/DocumentsPage';
import PublicRentalSummary from './pages/PublicRentalSummary';
import { Customer, Toy, Rental, User, UserRole, FinancialTransaction, CompanySettings as CompanyType } from './types';
import { INITIAL_TOYS, INITIAL_CUSTOMERS, INITIAL_RENTALS } from './services/mockData';
import { User as UserIcon } from 'lucide-react';
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyBUvwY-e7h0KZyFJv7n0ignpzlMUGJIurU",
  authDomain: "niklaus-b2b.firebaseapp.com",
  projectId: "niklaus-b2b",
  storageBucket: "niklaus-b2b.firebasestorage.app",
  messagingSenderId: "936430517671",
  appId: "1:936430517671:web:6a0f1b86a39621d74c4a82",
  measurementId: "G-3VGKJGWFSY"
};

const app = initializeApp(firebaseConfig);

const Login: React.FC<{ onLogin: (user: User) => void }> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [lastUser, setLastUser] = useState<User | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('susu_user');
    if (saved) setLastUser(JSON.parse(saved));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('colab')) {
      onLogin({ id: '2', name: 'Ricardo Melo', email: 'colab@susu.com', password: '123', role: UserRole.EMPLOYEE });
    } else {
      onLogin({ id: '1', name: 'Ana Souza', email: 'contato@susu.com', password: '123', role: UserRole.ADMIN });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-[40px] shadow-2xl p-10 border border-slate-100 flex flex-col items-center">
        <div className="text-center mb-10 w-full flex flex-col items-center">
          <div className="w-28 h-28 bg-blue-50 rounded-[40px] flex items-center justify-center mb-6 shadow-xl border-4 border-white overflow-hidden text-blue-300">
             {(lastUser?.profilePhotoUrl) ? (
               <img src={lastUser.profilePhotoUrl} className="w-full h-full object-cover" alt="User" />
             ) : (
               <UserIcon size={56} />
             )}
          </div>
          <h2 className="text-xl font-black text-slate-800 tracking-tight uppercase tracking-widest">Painel Administrativo</h2>
          <p className="text-slate-400 mt-1 font-medium text-sm">SUSU Animações e Brinquedos</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6 w-full">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">E-mail</label>
            <input type="email" required className="w-full px-6 py-4 bg-slate-50 border-0 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/20 font-bold" placeholder="Digite seu e-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Senha</label>
            <input type="password" required className="w-full px-6 py-4 bg-slate-50 border-0 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/20 font-bold" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button type="submit" className="w-full bg-gradient-to-br from-cyan-400 to-blue-600 text-white font-black py-5 rounded-2xl hover:shadow-2xl hover:scale-[1.02] transition-all shadow-xl shadow-blue-100 uppercase tracking-widest text-sm">Entrar no Sistema</button>
        </form>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [toys, setToys] = useState<Toy[]>(() => {
    const saved = localStorage.getItem('susu_toys');
    return saved ? JSON.parse(saved) : INITIAL_TOYS;
  });
  const [categories, setCategories] = useState<string[]>(() => {
    const saved = localStorage.getItem('susu_categories');
    return saved ? JSON.parse(saved) : ['Infláveis', 'Animação / Recreação', 'Eletrônicos', 'Mesa/Jogos', 'Cama Elástica', 'Espaço Kids', 'Outros'];
  });
  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('susu_customers');
    return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
  });
  const [rentals, setRentals] = useState<Rental[]>(() => {
    const saved = localStorage.getItem('susu_rentals');
    return saved ? JSON.parse(saved) : INITIAL_RENTALS;
  });
  const [transactions, setTransactions] = useState<FinancialTransaction[]>(() => {
    const saved = localStorage.getItem('susu_transactions');
    return saved ? JSON.parse(saved) : [];
  });
  const [staff, setStaff] = useState<User[]>([
    { id: '1', name: 'Ana Souza', email: 'ana@susu.com', password: '123', role: UserRole.ADMIN },
    { id: '2', name: 'Ricardo Melo', email: 'ricardo@susu.com', password: '123', role: UserRole.EMPLOYEE }
  ]);
  const [company, setCompany] = useState<CompanyType>(() => {
    const saved = localStorage.getItem('susu_company');
    return saved ? JSON.parse(saved) : {
      name: 'SUSU Animações e Brinquedos LTDA',
      cnpj: '00.000.000/0001-00',
      email: 'contato@susu.com',
      phone: '11999999999',
      address: 'Rua das Festas, 123, São Paulo - SP',
      contractTerms: 'Termos padrão...'
    };
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('susu_user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => localStorage.setItem('susu_toys', JSON.stringify(toys)), [toys]);
  useEffect(() => localStorage.setItem('susu_categories', JSON.stringify(categories)), [categories]);
  useEffect(() => localStorage.setItem('susu_company', JSON.stringify(company)), [company]);
  useEffect(() => localStorage.setItem('susu_customers', JSON.stringify(customers)), [customers]);
  useEffect(() => localStorage.setItem('susu_rentals', JSON.stringify(rentals)), [rentals]);
  useEffect(() => localStorage.setItem('susu_transactions', JSON.stringify(transactions)), [transactions]);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('susu_user');
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('susu_user', JSON.stringify(updatedUser));
  };

  return (
    <Router>
      <Routes>
        {/* Rota Pública do Resumo (Acessível sem Login) */}
        <Route path="/resumo/:id" element={<PublicRentalSummary rentals={rentals} toys={toys} company={company} />} />
        
        {/* Rotas Privadas */}
        <Route path="*" element={
          !user ? <Login onLogin={u => { setUser(u); localStorage.setItem('susu_user', JSON.stringify(u)); }} /> : (
            <Layout user={user} onLogout={handleLogout} onUpdateUser={handleUpdateUser}>
              <Routes>
                <Route path="/" element={user.role === UserRole.ADMIN ? <Dashboard rentals={rentals} toysCount={toys.length} transactions={transactions} /> : <Navigate to="/reservas" />} />
                <Route path="/reservas" element={<Rentals rentals={rentals} setRentals={setRentals} customers={customers} setCustomers={setCustomers} toys={toys} />} />
                <Route path="/brinquedos" element={<Inventory toys={toys} setToys={setToys} categories={categories} setCategories={setCategories} />} />
                <Route path="/clientes" element={<CustomersPage customers={customers} setCustomers={setCustomers} />} />
                <Route path="/disponibilidade" element={<Availability rentals={rentals} toys={toys} />} />
                <Route path="/orcamentos" element={<BudgetsPage rentals={rentals} setRentals={setRentals} customers={customers} toys={toys} company={company} />} />
                <Route path="/financeiro" element={user.role === UserRole.ADMIN ? <Financial rentals={rentals} setRentals={setRentals} transactions={transactions} setTransactions={setTransactions} /> : <Navigate to="/reservas" />} />
                <Route path="/contratos" element={<DocumentsPage type="contract" rentals={rentals} customers={customers} company={company} />} />
                <Route path="/recibos" element={<DocumentsPage type="receipt" rentals={rentals} customers={customers} company={company} />} />
                <Route path="/colaboradores" element={user.role === UserRole.ADMIN ? <Staff staff={staff} setStaff={setStaff} /> : <Navigate to="/reservas" />} />
                <Route path="/configuracoes" element={user.role === UserRole.ADMIN ? <AppSettings company={company} setCompany={setCompany} user={user} onUpdateUser={handleUpdateUser} /> : <Navigate to="/reservas" />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          )
        } />
      </Routes>
    </Router>
  );
};

export default App;
