import { Icon } from '@iconify/react';
import CardBox from 'src/components/shared/CardBox';

const AIHumanizer = () => {
  return (
    <CardBox className="flex flex-col items-center justify-center text-center py-16">
      <Icon icon="solar:user-circle-line-duotone" className="text-primary mb-4" height={48} />
      <h5 className="card-title text-xl font-semibold text-gray-900">AI Humanizer</h5>
      <p className="text-gray-500 mt-2">This tool is coming soon.</p>
    </CardBox>
  );
};

export default AIHumanizer;
