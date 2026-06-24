import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../lib/CartContext';
import { useThemeLanguage } from '../lib/ThemeLanguageContext';
import { ArrowLeft, ShoppingBag, Check, Shield, X, CreditCard } from 'lucide-react';
import { initializeRazorpayPayment } from '../lib/integrations/razorpay';

export function CartPage() {
  const navigate = useNavigate();
  const { darkMode } = useThemeLanguage();
  const { 
    cart, updateQuantity, removeFromCart, calculateSubtotal, 
    calculateDiscount, calculateTotal, clearCart,
    discountCode, setDiscountCode, discountApplied, setDiscountApplied,
    checkoutComplete, setCheckoutComplete 
  } = useCart();

  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [billingAddress, setBillingAddress] = useState({ name: 'Tanuja', phone: '0123456789', pin: '751019', street: 'Panchasakha Nagar, Dumduma Housing Colony, Bhubaneswar, Odisha' });
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [isAddressSaved, setIsAddressSaved] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const initiatePayment = () => {
    if (!isAddressSaved) {
      if (window.confirm("Do you want to discard your unsaved billing information?")) {
        setIsAddressSaved(true);
      } else {
        return;
      }
    }
    
    setIsPaying(true);
    initializeRazorpayPayment({
      amountInRs: calculateTotal(),
      productName: cart.map(i => i.product.name).join(', ') || 'Bundle of Remedies',
      userEmail: 'demo@nivarra.com',
      userName: billingAddress.name || 'Tanuja User',
      userPhone: billingAddress.phone || '9876543210',
      onSuccess: (paymentId) => {
        setIsPaying(false);
        setPaymentSuccess(true);
        
        fetch('/api/emails/welcome', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: 'demo@nivarra.com',
            userName: billingAddress.name || 'Tanuja User',
            stage: 'Active Menopause'
          })
        }).catch(err => console.warn('Resend mail broadcast failed:', err));

        setTimeout(() => {
          setPaymentSuccess(false);
          setCheckoutComplete(true);
          clearCart();
          triggerToast(`Payment successful! Reference ID: ${paymentId}`);
          
          setTimeout(() => {
            setCheckoutComplete(false);
            setDiscountApplied(false);
            setDiscountCode('');
          }, 3500);
        }, 1250);
      },
      onFailure: (reason) => {
        setIsPaying(false);
        triggerToast(`Payment declined: ${reason}`);
      }
    });
  };

  const handleApplyDiscount = (e: React.FormEvent) => {
    e.preventDefault();
    if (discountCode.toUpperCase() === 'NIVARRA50') {
      setDiscountApplied(true);
      triggerToast('Promo code applied successfully!');
    } else {
      triggerToast('Invalid promo code');
    }
  };

  return (
    <div id="checkout-view-container" className="max-w-[1400px] mx-auto px-4 md:px-8 pt-8 pb-16 min-h-screen animate-fade-in relative z-10">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[99999] bg-[#c4789e] text-white font-bold text-xs px-5 py-3.5 rounded-full shadow-2xl border border-white/20 animate-bounce flex items-center gap-2">
          <span>{toastMessage}</span>
        </div>
      )}
      <div className="flex items-center gap-4 mb-8 pb-4 border-b border-nivarra-border/50">
        <button 
          onClick={() => navigate('/store')}
          className="flex items-center gap-2 text-sm font-bold text-nivarra-text-secondary hover:text-nivarra-rose transition-colors bg-transparent border-none cursor-pointer"
        >
          <ArrowLeft size={16} />
          Back to Store
        </button>
        <h1 className="text-2xl md:text-3xl font-black text-nivarra-text-primary m-0">Secure Checkout</h1>
      </div>

      {cart.length === 0 && !checkoutComplete ? (
        <div className="text-center py-24 bg-nivarra-surface rounded-3xl border border-nivarra-border/50 shadow-card">
          <ShoppingBag size={48} className="mx-auto text-nivarra-text-muted mb-4 opacity-50" />
          <h2 className="text-xl font-bold text-nivarra-text-primary mb-2">Your cart is empty</h2>
          <p className="text-nivarra-text-secondary mb-8">Discover our wellness collection and add remedies to your cart.</p>
          <button 
            onClick={() => navigate('/store')}
            className="bg-nivarra-rose text-white px-8 py-3 rounded-full font-bold shadow-card hover:shadow-lg transition-all border-none cursor-pointer"
          >
            Explore Store
          </button>
        </div>
      ) : checkoutComplete ? (
        <div className="text-center flex-1 flex flex-col items-center justify-center py-24 space-y-6 animate-fade-in bg-nivarra-surface rounded-3xl border border-nivarra-border/50 shadow-card">
          <div className="w-24 h-24 bg-emerald-500/15 text-emerald-500 rounded-full flex items-center justify-center animate-bounce border border-emerald-500/10 shadow-lg">
            <Check size={40} strokeWidth={3} />
          </div>
          <div className="space-y-2">
            <h4 className="text-2xl md:text-3xl text-nivarra-text-primary font-black">Package Securely Registered!</h4>
            <p className="text-sm text-nivarra-text-secondary leading-relaxed max-w-md mx-auto font-normal">
              Assigned transit track id: <code className="bg-nivarra-base px-2 py-1 rounded-md border border-nivarra-border text-emerald-600 font-mono font-bold">pay_NIV_R5078</code>. Your remedies will arrive safely wrapped in discrete eco-packaging.
            </p>
          </div>
          
          <button 
            onClick={() => {
              setCheckoutComplete(false);
              navigate('/store');
            }}
            className="mt-8 bg-nivarra-rose text-white font-extrabold text-sm px-8 py-4 rounded-full shadow-card hover:shadow-lg hover:-translate-y-1 transition-all border-none cursor-pointer"
          >
            Keep Browsing Solutions
          </button>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          {/* LEFT COLUMN - CART DETAILS */}
          <div className="space-y-6 flex-1 w-full">
            <div className="bg-nivarra-surface rounded-3xl p-6 md:p-8 border border-nivarra-border/50 shadow-card">
              <h2 className="text-lg font-black text-nivarra-text-primary mb-6 flex items-center justify-between pb-4 border-b border-nivarra-border/50">
                <span>Order Summary</span>
                <span className="text-xs bg-nivarra-base px-3 py-1 rounded-full text-nivarra-text-secondary">{cart.length} items</span>
              </h2>
              
              <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                {cart.map(item => (
                  <div key={item.product.id} className="p-3 bg-white dark:bg-[#1A1723] rounded-[12px] shadow-card flex gap-3 items-center justify-between border border-nivarra-border/40">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <img 
                        src={item.product.image} 
                        alt={item.product.name} 
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-xl object-cover border border-nivarra-border shrink-0"
                      />
                      <div className="min-w-0 flex-1 flex flex-col">
                        <h4 className="text-xs font-bold text-nivarra-text-primary flex-1 min-w-0 truncate" title={item.product.name}>{item.product.name}</h4>
                        <span className="text-[10.5px] text-nivarra-text-secondary font-bold block">₹{item.product.price}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center border border-nivarra-border rounded-xl bg-nivarra-surface overflow-hidden">
                        <button 
                          type="button"
                          onClick={() => updateQuantity(item.product.id, -1)}
                          className="px-2 py-1 text-xs hover:bg-nivarra-base text-nivarra-text-secondary border-none cursor-pointer bg-transparent"
                        >
                          -
                        </button>
                        <span className="px-1 text-xs font-extrabold text-nivarra-text-primary min-w-[20px] text-center">{item.quantity}</span>
                        <button 
                          type="button"
                          onClick={() => updateQuantity(item.product.id, 1)}
                          className="px-2 py-1 text-xs hover:bg-nivarra-base text-nivarra-text-secondary border-none cursor-pointer bg-transparent"
                        >
                          +
                        </button>
                      </div>

                      <button 
                        type="button"
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-1.5 hover:bg-rose-500/10 text-nivarra-text-muted hover:text-rose-500 rounded-xl transition-all cursor-pointer border-none bg-transparent"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-nivarra-border pt-6 mt-6 space-y-4">
                <div className="space-y-2 text-sm text-nivarra-text-secondary font-medium">
                  <div className="flex justify-between">
                    <span>Items Subtotal</span>
                    <span>₹{calculateSubtotal()}</span>
                  </div>
                  {discountApplied && (
                    <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                      <span>Promo Reduction (50%)</span>
                      <span>-₹{calculateDiscount()}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Delivery Charges</span>
                    <span>₹50</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Handling Fees</span>
                    <span>₹9</span>
                  </div>
                  <div className="flex justify-between text-lg font-black text-nivarra-text-primary border-t border-nivarra-border/20 pt-4 mt-2">
                    <span>Grand Total</span>
                    <span className="text-nivarra-rose">₹{calculateTotal()}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-nivarra-surface rounded-3xl p-6 md:p-8 border border-nivarra-border/50 shadow-card">
              <h3 className="text-sm font-bold text-nivarra-text-primary mb-4 flex items-center gap-2">
                <Shield size={16} className="text-[#5BAF97]" /> Nivarra Privacy Guarantee
              </h3>
              <p className="text-xs text-nivarra-text-secondary leading-relaxed">
                Your order will be shipped in completely unmarked, unbranded packaging to ensure your total privacy. The delivery label will only state "NIV Pvt Ltd".
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN - PAYMENT GATEWAY */}
          <div className="sticky top-24 w-full lg:w-[420px] xl:w-[480px] shrink-0">
            <div className="bg-[#0f111e] text-white w-full rounded-3xl shadow-2xl border border-slate-800 p-6 flex flex-col justify-between overflow-hidden relative font-sans">
              <span className="absolute -right-12 -top-12 w-28 h-28 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
              
              {/* Razorpay Header */}
              <div className="flex justify-between items-center border-b border-slate-800 pb-3.5 relative z-10 shrink-0">
                <div className="flex items-center gap-1.5 select-none">
                  <span className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3 h-3 text-white">
                      <path d="M12 2L2 7l10 5 10-5-10-5z" />
                      <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                  </span>
                  <span className="font-bold tracking-tight text-[15px]">Razorpay</span>
                  <span className="bg-emerald-500/10 text-emerald-400 text-[9px] font-black px-1.5 py-0.5 rounded ml-1 tracking-wider border border-emerald-500/20">TEST</span>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] text-slate-400 font-medium tracking-wide">NIVARRA WELLNESS</span>
                  <span className="block text-[15px] font-black tracking-tight text-white mt-0.5">₹{calculateTotal()}</span>
                </div>
              </div>

              {/* Secure Payment Body */}
              <div className="flex-1 py-5 flex flex-col gap-4 relative z-10 overflow-y-auto min-h-[320px]">
                
                {/* Contact Email locked */}
                <div className="bg-[#161827] rounded-xl p-3 border border-slate-800/80">
                  <span className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Contact</span>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-medium text-slate-300">demo@nivarra.com</span>
                  </div>
                </div>

                {/* Billing Address Form */}
                <div className="bg-[#161827] rounded-xl p-3 border border-slate-800/80 relative">
                  <div className="flex justify-between items-center mb-2">
                    <span className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Billing Detail</span>
                    {!showAddressForm && (
                      <button 
                        type="button"
                        onClick={() => { setShowAddressForm(true); setIsAddressSaved(false); }}
                        className="text-[10px] font-bold text-blue-400 hover:text-blue-300 transition-colors border-none bg-transparent cursor-pointer"
                      >
                        {isAddressSaved ? 'Edit' : 'Change'}
                      </button>
                    )}
                  </div>
                  
                  {showAddressForm ? (
                    <div className="space-y-2.5 mt-2 animate-fade-in">
                      <input 
                        type="text" 
                        value={billingAddress.name}
                        onChange={(e) => setBillingAddress({...billingAddress, name: e.target.value})}
                        placeholder="Full Name" 
                        className="w-full bg-[#0f111e] border border-slate-700/60 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                      />
                      <input 
                        type="tel" 
                        value={billingAddress.phone}
                        onChange={(e) => setBillingAddress({...billingAddress, phone: e.target.value})}
                        placeholder="Phone Number" 
                        className="w-full bg-[#0f111e] border border-slate-700/60 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                      />
                      <input 
                        type="text" 
                        value={billingAddress.pin}
                        onChange={(e) => setBillingAddress({...billingAddress, pin: e.target.value})}
                        placeholder="PIN Code" 
                        className="w-full bg-[#0f111e] border border-slate-700/60 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                      />
                      <textarea 
                        value={billingAddress.street}
                        onChange={(e) => setBillingAddress({...billingAddress, street: e.target.value})}
                        placeholder="Street Address" 
                        rows={2}
                        className="w-full bg-[#0f111e] border border-slate-700/60 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                      />
                      <div className="flex justify-end pt-1">
                        <button 
                          type="button"
                          onClick={() => { setShowAddressForm(false); setIsAddressSaved(true); }}
                          className="bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-bold px-4 py-1.5 rounded-md transition-colors border-none cursor-pointer"
                        >
                          Save Address
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-[11.5px] text-slate-300 leading-relaxed font-medium">
                      <span className="block text-white mb-0.5">{billingAddress.name} ({billingAddress.phone})</span>
                      <span className="block text-slate-400">{billingAddress.street}</span>
                      <span className="block text-slate-400">{billingAddress.pin}</span>
                    </div>
                  )}
                </div>

                {/* Payment Method Selector (Visual Only) */}
                <div className="bg-[#161827] rounded-xl p-3 border border-slate-800/80">
                   <span className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-2">Payment Options</span>
                   <div className="grid grid-cols-2 gap-2">
                     <div className="bg-blue-600/10 border border-blue-500/30 rounded-lg p-2 text-center cursor-pointer transition-colors text-blue-400">
                       <span className="text-[11px] font-bold tracking-wide">UPI / QR</span>
                     </div>
                     <div className="bg-[#0f111e] border border-slate-800 rounded-lg p-2 text-center cursor-pointer hover:bg-slate-800/50 transition-colors text-slate-400">
                       <span className="text-[11px] font-bold tracking-wide">Card</span>
                     </div>
                     <div className="bg-[#0f111e] border border-slate-800 rounded-lg p-2 text-center cursor-pointer hover:bg-slate-800/50 transition-colors text-slate-400">
                       <span className="text-[11px] font-bold tracking-wide">Netbanking</span>
                     </div>
                     <div className="bg-[#0f111e] border border-slate-800 rounded-lg p-2 text-center cursor-pointer hover:bg-slate-800/50 transition-colors text-slate-400">
                       <span className="text-[11px] font-bold tracking-wide">Wallet</span>
                     </div>
                   </div>
                </div>

              </div>

              {/* Pay Button Footer */}
              <div className="pt-4 border-t border-slate-800 relative z-10 shrink-0">
                <button 
                  type="button"
                  onClick={initiatePayment}
                  disabled={isPaying || !isAddressSaved}
                  className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-[13px] py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer border-none"
                >
                  {isPaying ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <Shield size={14} className="opacity-80" />
                      <span>Pay Securely ₹{calculateTotal()}</span>
                    </>
                  )}
                </button>
                <div className="text-center mt-3 flex items-center justify-center gap-1.5 text-slate-500">
                  <Shield size={10} />
                  <span className="text-[9px] uppercase tracking-widest font-bold">128-bit SSL Encrypted</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
