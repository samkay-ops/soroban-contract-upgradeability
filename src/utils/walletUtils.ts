import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WalletConnectionModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'select' | 'connect' | 'confirm'>('select');

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
      >
        {/* Step indicators, QR code, animations, error retry */}
        {step === 'select' && <div>Select Wallet</div>}
      </motion.div>
    </AnimatePresence>
  );
};

export default WalletConnectionModal;
