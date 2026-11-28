import Link from 'next/link';
import { LinkTo } from './styles';

const GetStartedButton = ({
  padding,
  label = 'Partner With Us',
}: {
  padding: string;
  label?: string;
}) => {
  return (
    <LinkTo
      style={{
        padding: padding,
      }}
      href="/contact"
    >
      {label}
    </LinkTo>
  );
};

export default GetStartedButton;
