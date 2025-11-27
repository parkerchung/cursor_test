import clsx from 'clsx';
import './CalculatorButton.css';

type Variant = 'default' | 'operator' | 'ghost';

interface Props {
  label: string;
  variant?: Variant;
  className?: string;
  onPress: () => void;
}

const CalculatorButton = ({ label, variant = 'default', className, onPress }: Props) => {
  return (
    <button
      type="button"
      className={clsx('calc-btn', variant, className)}
      onClick={onPress}
    >
      {label}
    </button>
  );
};

export default CalculatorButton;

