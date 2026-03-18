import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Minus, 
  CheckCircle2, 
  Building2, 
  Utensils, 
  DoorOpen, 
  Smartphone, 
  ArrowRight, 
  ShieldCheck, 
  Receipt, 
  CreditCard, 
  Wallet, 
  Info, 
  Search, 
  Filter, 
  LayoutDashboard,
  Clock,
  CheckCircle,
  Truck
} from 'lucide-react';
import { Layout } from './components/Layout';
import { OrderStep, MealOption, OrderData, DeliveryTask, InvoiceTask } from './types';

const MEAL_OPTIONS: MealOption[] = [
  {
    id: 'standard',
    name: '标准套餐 (2荤2素)',
    description: '精选主荤+副荤+季节时蔬*2+米饭+例汤',
    price: 35,
    image: 'https://picsum.photos/seed/meal1/600/400'
  },
  {
    id: 'deluxe',
    name: '豪华套餐 (3荤3素)',
    description: '主荤*2+副荤+季节时蔬*3+五谷饭+炖汤+水果',
    price: 50,
    image: 'https://picsum.photos/seed/meal2/600/400'
  }
];

const MOCK_DELIVERY_TASKS: DeliveryTask[] = [
  { id: '1', companyName: '博瑞咨询有限公司', room: '3楼 302评标室', mealName: '行政套餐', count: 12, status: 'pending' },
  { id: '2', companyName: '大诚招标代理', room: '5楼 508评标室', mealName: '标准套餐', count: 8, status: 'pending' },
  { id: '3', companyName: '华建工程咨询', room: '2楼 201评标室', mealName: '商务套餐', count: 15, status: 'delivered', time: '11:20:00' },
  { id: '4', companyName: '信达招标实业', room: '4楼 412评标室', mealName: '素食套餐', count: 5, status: 'pending' },
];

const MOCK_INVOICE_TASKS: InvoiceTask[] = [
  { id: '1', companyName: '中兴贸易有限公司', orderId: 'ORD20231024001', time: '2023-10-24 12:30', amount: 450, status: 'pending' },
  { id: '2', companyName: '鼎盛建筑工程集团', orderId: 'ORD20231024022', time: '2023-10-24 13:15', amount: 1280, status: 'pending' },
  { id: '3', companyName: '宏泰联创科技有限公司', orderId: 'ORD20231024045', time: '2023-10-24 14:02', amount: 320, status: 'pending' },
];

export default function App() {
  const [view, setView] = useState<'home' | 'user' | 'admin' | 'finance'>('home');
  const [step, setStep] = useState<OrderStep>(OrderStep.ENTRY);
  const [orderData, setOrderData] = useState<OrderData>({
    agencyName: '',
    mealCount: 1,
    roomNumber: '',
    phoneNumber: '',
  });
  const [deliveryTasks, setDeliveryTasks] = useState<DeliveryTask[]>(MOCK_DELIVERY_TASKS);
  const [invoiceTasks, setInvoiceTasks] = useState<InvoiceTask[]>(MOCK_INVOICE_TASKS);
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceTask | null>(null);

  const handleNextStep = () => {
    if (step === OrderStep.ENTRY) setStep(OrderStep.MEAL_SELECTION);
    else if (step === OrderStep.MEAL_SELECTION) setStep(OrderStep.INVOICE);
    else if (step === OrderStep.INVOICE) setStep(OrderStep.PAYMENT);
    else if (step === OrderStep.PAYMENT) setStep(OrderStep.SUCCESS);
  };

  const handlePrevStep = () => {
    if (step === OrderStep.MEAL_SELECTION) setStep(OrderStep.ENTRY);
    else if (step === OrderStep.INVOICE) setStep(OrderStep.MEAL_SELECTION);
    else if (step === OrderStep.PAYMENT) setStep(OrderStep.INVOICE);
  };

  const renderHome = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-1 p-5 space-y-6 bg-[#F7F8FA]"
    >
      {/* Banner Section */}
      <div className="relative h-44 rounded-2xl overflow-hidden shadow-lg">
        <img 
          src="https://picsum.photos/seed/food-banner/800/400" 
          alt="Banner" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-5">
          <h2 className="text-white text-xl font-bold">智慧订餐管理系统</h2>
          <p className="text-white/80 text-xs mt-1">高效、便捷、透明的后勤服务</p>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => { setView('user'); setStep(OrderStep.ENTRY); }}
          className="bg-white p-5 rounded-2xl shadow-sm border border-slate-50 flex flex-col items-center gap-3 active:scale-95 transition-transform"
        >
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
            <Utensils size={28} />
          </div>
          <div className="text-center">
            <span className="block font-bold text-slate-800">我要订餐</span>
            <span className="text-[10px] text-slate-400">快速录入订餐信息</span>
          </div>
        </button>
        <button 
          onClick={() => setView('admin')}
          className="bg-white p-5 rounded-2xl shadow-sm border border-slate-50 flex flex-col items-center gap-3 active:scale-95 transition-transform"
        >
          <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-500">
            <Clock size={28} />
          </div>
          <div className="text-center">
            <span className="block font-bold text-slate-800">配送管理</span>
            <span className="text-[10px] text-slate-400">实时查看配送进度</span>
          </div>
        </button>
        <button 
          onClick={() => setView('finance')}
          className="bg-white p-5 rounded-2xl shadow-sm border border-slate-50 flex flex-col items-center gap-3 active:scale-95 transition-transform"
        >
          <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-500">
            <Receipt size={28} />
          </div>
          <div className="text-center">
            <span className="block font-bold text-slate-800">财务开票</span>
            <span className="text-[10px] text-slate-400">电子发票一键申请</span>
          </div>
        </button>
        <button 
          className="bg-white p-5 rounded-2xl shadow-sm border border-slate-50 flex flex-col items-center gap-3 active:scale-95 transition-transform opacity-50"
        >
          <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
            <Info size={28} />
          </div>
          <div className="text-center">
            <span className="block font-bold text-slate-800">使用指南</span>
            <span className="text-[10px] text-slate-400">了解系统操作流程</span>
          </div>
        </button>
      </div>

      {/* Notice Section */}
      <div className="bg-white p-4 rounded-2xl border border-slate-50 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            <ShieldCheck size={18} className="text-success" />
            系统公告
          </h3>
          <span className="text-[10px] text-slate-400">更多</span>
        </div>
        <div className="space-y-3">
          <div className="flex gap-3 items-start p-2 hover:bg-slate-50 rounded-lg transition-colors">
            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"></div>
            <p className="text-xs text-slate-600 leading-relaxed">关于本周五评标室订餐时间调整的通知...</p>
          </div>
          <div className="flex gap-3 items-start p-2 hover:bg-slate-50 rounded-lg transition-colors">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-1.5 shrink-0"></div>
            <p className="text-xs text-slate-600 leading-relaxed">电子发票系统升级维护公告 (3月20日)</p>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const toggleDeliveryStatus = (id: string) => {
    setDeliveryTasks(tasks => tasks.map(t => 
      t.id === id ? { ...t, status: t.status === 'pending' ? 'delivered' : 'pending', time: t.status === 'pending' ? new Date().toLocaleTimeString() : undefined } : t
    ));
  };

  const renderUserFlow = () => {
    switch (step) {
      case OrderStep.ENTRY:
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 flex flex-col bg-white"
          >
            <div className="p-6 space-y-2">
              <h1 className="text-2xl font-black tracking-tight">订餐信息录入</h1>
              <p className="text-slate-400 text-xs">请填写以下信息以继续下一步操作</p>
            </div>

            <div className="px-6 space-y-6">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 flex items-center gap-2">
                    <Building2 size={14} className="text-primary" />
                    代理机构名称
                  </label>
                  <input 
                    type="text" 
                    placeholder="请输入公司全称"
                    className="w-full h-12 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-primary/20 px-4 text-sm"
                    value={orderData.agencyName}
                    onChange={e => setOrderData({...orderData, agencyName: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 flex items-center gap-2">
                      <Utensils size={14} className="text-primary" />
                      订餐份数
                    </label>
                    <div className="flex items-center h-12 rounded-xl bg-slate-50 px-3 justify-between">
                      <button 
                        onClick={() => setOrderData({...orderData, mealCount: Math.max(1, orderData.mealCount - 1)})}
                        className="w-7 h-7 flex items-center justify-center rounded-lg bg-white shadow-sm text-slate-600 active:scale-90 transition-transform"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="font-bold text-base">{orderData.mealCount}</span>
                      <button 
                        onClick={() => setOrderData({...orderData, mealCount: orderData.mealCount + 1})}
                        className="w-7 h-7 flex items-center justify-center rounded-lg bg-primary text-white shadow-sm active:scale-90 transition-transform"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 flex items-center gap-2">
                      <DoorOpen size={14} className="text-primary" />
                      评标室号
                    </label>
                    <input 
                      type="text" 
                      placeholder="房间号"
                      className="w-full h-12 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-primary/20 px-4 text-sm"
                      value={orderData.roomNumber}
                      onChange={e => setOrderData({...orderData, roomNumber: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 flex items-center gap-2">
                    <Smartphone size={14} className="text-primary" />
                    联系手机
                  </label>
                  <input 
                    type="tel" 
                    placeholder="请输入11位手机号"
                    className="w-full h-12 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-primary/20 px-4 text-sm"
                    value={orderData.phoneNumber}
                    onChange={e => setOrderData({...orderData, phoneNumber: e.target.value})}
                  />
                </div>
              </div>

              <div className="p-4 bg-amber-50 rounded-xl flex gap-3 border border-amber-100/50">
                <Info size={16} className="text-amber-500 shrink-0 mt-0.5" />
                <p className="text-[10px] text-amber-700 leading-relaxed">
                  请确保信息真实有效，以便后勤人员准确配送。如有特殊要求请在备注中说明。
                </p>
              </div>
            </div>

            <div className="mt-auto p-6">
              <button 
                onClick={handleNextStep}
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 text-base active:scale-[0.98]"
              >
                下一步 <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>
        );

      case OrderStep.MEAL_SELECTION:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 flex flex-col bg-white"
          >
            <div className="p-5 border-b border-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button onClick={handlePrevStep} className="text-slate-400 active:text-primary transition-colors"><ChevronLeft size={24} /></button>
                <h2 className="text-lg font-bold">餐食选择</h2>
              </div>
              <div className="text-[10px] font-bold text-primary bg-primary/5 px-2 py-1 rounded-md">2 / 4</div>
            </div>

            <div className="flex-1 p-5 space-y-5 overflow-y-auto pb-32">
              {MEAL_OPTIONS.map(meal => (
                <div 
                  key={meal.id}
                  onClick={() => setOrderData({...orderData, selectedMealId: meal.id})}
                  className={`group cursor-pointer rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                    orderData.selectedMealId === meal.id ? 'border-primary bg-primary/[0.02]' : 'border-slate-50'
                  }`}
                >
                  <div className="relative aspect-[16/9]">
                    <img src={meal.image} alt={meal.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute top-3 right-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                        orderData.selectedMealId === meal.id ? 'bg-primary text-white scale-110' : 'bg-black/20 text-white/50'
                      }`}>
                        <CheckCircle2 size={14} />
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-end">
                      <div className="space-y-1">
                        <h4 className="text-base font-bold text-slate-800">{meal.name}</h4>
                        <p className="text-[10px] text-slate-400 leading-relaxed">{meal.description}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-lg font-black text-primary">¥{meal.price}</span>
                        <span className="text-[10px] text-slate-400 block">/ 份</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="fixed bottom-[60px] left-0 right-0 max-w-[500px] mx-auto bg-white/90 backdrop-blur-md border-t border-slate-50 p-5 space-y-4 shadow-lg z-40">
              <div className="flex justify-between items-center">
                <div className="space-y-0.5">
                  <span className="text-[10px] text-slate-400">已选: {MEAL_OPTIONS.find(m => m.id === orderData.selectedMealId)?.name || '未选择'}</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xs font-medium text-slate-600">总计:</span>
                    <span className="text-xl font-black text-primary">¥{(MEAL_OPTIONS.find(m => m.id === orderData.selectedMealId)?.price || 0) * orderData.mealCount}.00</span>
                  </div>
                </div>
                <button 
                  onClick={handleNextStep}
                  disabled={!orderData.selectedMealId}
                  className="px-8 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-50 active:scale-95 transition-all text-sm"
                >
                  下一步 <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        );

      case OrderStep.INVOICE:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 flex flex-col bg-white"
          >
            <div className="p-5 border-b border-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button onClick={handlePrevStep} className="text-slate-400 active:text-primary transition-colors"><ChevronLeft size={24} /></button>
                <h2 className="text-lg font-bold">开票信息</h2>
              </div>
              <div className="text-[10px] font-bold text-primary bg-primary/5 px-2 py-1 rounded-md">3 / 4</div>
            </div>

            <div className="flex-1 p-6 space-y-6 overflow-y-auto pb-32">
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">单位名称 <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      placeholder="请输入公司全称"
                      className="w-full h-12 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-primary/20 px-4 text-sm"
                      defaultValue={orderData.agencyName}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">纳税人识别号 <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      placeholder="15-20位统一社会信用代码"
                      className="w-full h-12 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-primary/20 px-4 text-sm uppercase"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">收票人邮箱 <span className="text-red-500">*</span></label>
                    <input 
                      type="email" 
                      placeholder="用于接收电子发票"
                      className="w-full h-12 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-primary/20 px-4 text-sm"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-50 space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">选填信息</h4>
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">开户银行</label>
                      <input type="text" placeholder="请输入开户行名称" className="w-full h-12 rounded-xl bg-slate-50 border-none px-4 text-sm" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">银行账号</label>
                      <input type="text" placeholder="请输入银行账号" className="w-full h-12 rounded-xl bg-slate-50 border-none px-4 text-sm" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="fixed bottom-[60px] left-0 right-0 max-w-[500px] mx-auto bg-white border-t border-slate-50 p-5 z-40">
              <button 
                onClick={handleNextStep}
                className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
              >
                提交订单 <CheckCircle2 size={18} />
              </button>
            </div>
          </motion.div>
        );

      case OrderStep.PAYMENT:
        return (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 flex flex-col bg-[#F7F8FA]"
          >
            <div className="p-5 bg-white border-b border-slate-50 flex items-center">
              <button onClick={handlePrevStep} className="text-slate-400"><ChevronLeft size={24} /></button>
              <h1 className="flex-1 text-center font-bold text-base">订单支付</h1>
              <div className="w-6"></div>
            </div>

            <div className="flex-1 overflow-y-auto">
              <section className="py-10 flex flex-col items-center bg-white">
                <p className="text-slate-400 text-[10px] mb-2">支付剩余时间 14:59</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-bold text-slate-800">¥</span>
                  <span className="text-4xl font-black tracking-tight text-slate-900">{(MEAL_OPTIONS.find(m => m.id === orderData.selectedMealId)?.price || 0) * orderData.mealCount}.00</span>
                </div>
                <div className="mt-4 px-3 py-1 bg-primary/5 text-primary text-[10px] font-bold rounded-full flex items-center gap-1">
                  <ShieldCheck size={12} /> 官方安全支付环境
                </div>
              </section>

              <div className="p-5 space-y-5">
                <div className="bg-white rounded-2xl p-4 space-y-3 shadow-sm">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">订单编号</span>
                    <span className="font-bold text-slate-700">ORD202310240012</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">订餐机构</span>
                    <span className="font-bold text-slate-700">{orderData.agencyName || '某某招标代理'}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">餐食详情</span>
                    <span className="font-bold text-slate-700">{MEAL_OPTIONS.find(m => m.id === orderData.selectedMealId)?.name} × {orderData.mealCount} 份</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-400 uppercase ml-1">选择支付方式</h3>
                  <div className="space-y-3">
                    <label className="flex items-center p-4 rounded-2xl bg-white border-2 border-primary shadow-sm cursor-pointer">
                      <div className="w-10 h-10 bg-[#07C160] rounded-xl flex items-center justify-center text-white">
                        <Wallet size={22} />
                      </div>
                      <div className="ml-4 flex-1">
                        <p className="font-bold text-sm">微信支付</p>
                        <p className="text-slate-400 text-[10px]">推荐使用，更快捷</p>
                      </div>
                      <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                        <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
                      </div>
                    </label>
                    <label className="flex items-center p-4 rounded-2xl bg-white border-2 border-transparent shadow-sm cursor-pointer">
                      <div className="w-10 h-10 bg-[#1677FF] rounded-xl flex items-center justify-center text-white">
                        <CreditCard size={22} />
                      </div>
                      <div className="ml-4 flex-1">
                        <p className="font-bold text-sm">支付宝</p>
                        <p className="text-slate-400 text-[10px]">支持花呗/余额宝</p>
                      </div>
                      <div className="w-5 h-5 rounded-full border-2 border-slate-100"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <footer className="p-5 bg-white border-t border-slate-50">
              <button 
                onClick={handleNextStep}
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 text-base active:scale-[0.98] transition-all"
              >
                立即支付 ¥{(MEAL_OPTIONS.find(m => m.id === orderData.selectedMealId)?.price || 0) * orderData.mealCount}.00
              </button>
            </footer>
          </motion.div>
        );

      case OrderStep.SUCCESS:
        return (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 flex flex-col items-center justify-center p-6 bg-white"
          >
            <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center text-success mb-6">
              <CheckCircle size={48} />
            </div>
            <h1 className="text-2xl font-bold mb-2">支付成功</h1>
            <p className="text-slate-400 text-sm mb-10">您的订单已支付完成，请耐心等待配餐</p>

            <div className="w-full bg-slate-50 rounded-2xl p-5 space-y-4 mb-10">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">订单编号</span>
                <span className="font-bold text-slate-700">ORD202310240001</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">支付时间</span>
                <span className="font-bold text-slate-700">2023-10-24 12:30:15</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200/50">
                <span className="text-slate-400">支付金额</span>
                <span className="text-primary text-lg font-black">¥{(MEAL_OPTIONS.find(m => m.id === orderData.selectedMealId)?.price || 0) * orderData.mealCount}.00</span>
              </div>
            </div>

            <div className="w-full space-y-4">
              <button 
                onClick={() => setView('home')}
                className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 active:scale-[0.98] transition-all"
              >
                返回首页
              </button>
              <button className="w-full py-4 bg-slate-50 text-slate-600 font-bold rounded-2xl active:scale-[0.98] transition-all">
                查看订单详情
              </button>
            </div>
          </motion.div>
        );
    }
  };

  const renderAdminFlow = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-1 flex flex-col bg-[#F7F8FA]"
    >
      <header className="bg-white px-5 py-6 sticky top-0 z-10 border-b border-slate-50">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center text-amber-500">
              <Truck size={18} />
            </div>
            <h1 className="text-lg font-bold text-slate-800">配送管理</h1>
          </div>
          <div className="flex gap-4 text-slate-400">
            <Search size={20} />
            <Filter size={20} />
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-slate-50 p-3 rounded-xl text-center">
            <p className="text-[10px] text-slate-400 mb-0.5">总数</p>
            <p className="text-lg font-black text-slate-800">128</p>
          </div>
          <div className="bg-amber-50 p-3 rounded-xl text-center">
            <p className="text-[10px] text-amber-600 mb-0.5">待送</p>
            <p className="text-lg font-black text-amber-600">{deliveryTasks.filter(t => t.status === 'pending').length}</p>
          </div>
          <div className="bg-green-50 p-3 rounded-xl text-center">
            <p className="text-[10px] text-green-600 mb-0.5">已送</p>
            <p className="text-lg font-black text-green-600">{deliveryTasks.filter(t => t.status === 'delivered').length}</p>
          </div>
        </div>
      </header>

      <div className="p-5 space-y-4 overflow-y-auto pb-24">
        {deliveryTasks.map(task => (
          <div 
            key={task.id}
            className={`bg-white rounded-2xl p-4 shadow-sm border-l-4 transition-all ${
              task.status === 'pending' ? 'border-l-amber-500' : 'border-l-slate-200 opacity-60'
            }`}
          >
            <div className="flex justify-between items-start mb-3">
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-slate-800">{task.companyName}</h4>
                <div className="flex items-center gap-1.5 text-slate-400 text-[10px]">
                  <DoorOpen size={12} /> <span>{task.room}</span>
                </div>
              </div>
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                task.status === 'pending' ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-400'
              }`}>
                {task.status === 'pending' ? '待配送' : '已送达'}
              </span>
            </div>

            <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl mb-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-white rounded-md flex items-center justify-center text-primary shadow-sm">
                  <Utensils size={12} />
                </div>
                <span className="text-xs font-bold text-slate-700">{task.mealName}</span>
              </div>
              <span className="font-black text-base text-slate-900">x {task.count}</span>
            </div>

            {task.status === 'pending' ? (
              <button 
                onClick={() => toggleDeliveryStatus(task.id)}
                className="w-full bg-primary text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md shadow-primary/10"
              >
                <CheckCircle2 size={16} /> 确认送达
              </button>
            ) : (
              <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 py-1">
                <Clock size={12} /> 送达时间: {task.time}
              </div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );

  const renderFinanceFlow = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-1 flex flex-col bg-[#F7F8FA] relative overflow-hidden"
    >
      <header className="bg-white px-5 pt-6 pb-2 border-b border-slate-50 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-500">
              <ShieldCheck size={18} />
            </div>
            <h1 className="text-lg font-bold text-slate-800">财务开票</h1>
          </div>
          <Search size={20} className="text-slate-400" />
        </div>
        <div className="flex gap-8">
          <button className="relative pb-3 font-bold text-sm text-primary">
            待开票
            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full"></div>
          </button>
          <button className="pb-3 text-slate-400 font-medium text-sm">已开票</button>
        </div>
      </header>

      <div className="flex-1 p-5 space-y-4 overflow-y-auto pb-24">
        {invoiceTasks.map(task => (
          <div key={task.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-50">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400">
                  <Building2 size={14} />
                </div>
                <h3 className="font-bold text-sm text-slate-800">{task.companyName}</h3>
              </div>
              <span className="text-[9px] px-2 py-0.5 bg-green-50 text-green-600 rounded-md font-bold">已支付</span>
            </div>
            <div className="flex justify-between items-end">
              <div className="space-y-1 text-[10px] text-slate-400">
                <p>单号：{task.orderId}</p>
                <p>时间：{task.time}</p>
              </div>
              <div className="text-right">
                <p className="text-[9px] text-slate-400 mb-0.5">应开金额</p>
                <p className="text-xl font-black text-primary">¥{task.amount.toFixed(2)}</p>
              </div>
            </div>
            <button 
              onClick={() => setSelectedInvoice(task)}
              className="w-full mt-4 py-3 bg-slate-50 rounded-xl text-primary font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              详情与开票 <ArrowRight size={14} />
            </button>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedInvoice && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedInvoice(null)}
              className="absolute inset-0 bg-black/60 z-40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="absolute bottom-0 left-0 right-0 bg-white z-50 rounded-t-[2.5rem] shadow-2xl flex flex-col max-h-[90%]"
            >
              <div className="w-10 h-1 bg-slate-100 rounded-full mx-auto mt-4 mb-6" />
              <div className="px-8 pb-10 space-y-8">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-black text-slate-800">发票详情</h2>
                  <button onClick={() => setSelectedInvoice(null)} className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
                    <Plus size={20} className="rotate-45" />
                  </button>
                </div>
                
                <div className="space-y-6">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">抬头名称</label>
                    <p className="text-base font-bold text-slate-800">{selectedInvoice.companyName}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">纳税人识别号</label>
                      <p className="text-xs font-bold text-slate-700">91440101MA59XXXXXX</p>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">电子邮箱</label>
                      <p className="text-xs font-bold text-slate-700">finance@zx-trade.com</p>
                    </div>
                  </div>
                  <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs text-slate-500 font-medium">餐饮服务费</span>
                      <span className="text-lg font-black text-slate-800">¥{selectedInvoice.amount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-slate-400">
                      <span>税率: 6%</span>
                      <span>税额: ¥{(selectedInvoice.amount * 0.06).toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    onClick={() => {
                      alert('发票已发送至预留邮箱！');
                      setSelectedInvoice(null);
                    }}
                    className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-xl shadow-primary/20 flex items-center justify-center gap-2 text-base active:scale-[0.98] transition-all"
                  >
                    发送电子发票 <ArrowRight size={18} className="-rotate-45" />
                  </button>
                  <p className="text-center text-[10px] text-slate-400 mt-4">确认后系统将自动生成并发送 PDF 格式发票</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );

  return (
    <Layout 
      activeTab={view === 'home' ? 'home' : view === 'user' ? 'order' : view === 'admin' ? 'admin' : 'finance'}
      onTabChange={(tab) => {
        if (tab === 'home') setView('home');
        else if (tab === 'order') { setView('user'); setStep(OrderStep.ENTRY); }
        else if (tab === 'admin') setView('admin');
        else if (tab === 'finance') setView('finance');
      }}
      hideHeader={view === 'home'}
    >
      {view === 'home' && renderHome()}
      {view === 'user' && renderUserFlow()}
      {view === 'admin' && renderAdminFlow()}
      {view === 'finance' && renderFinanceFlow()}
    </Layout>
  );
}
