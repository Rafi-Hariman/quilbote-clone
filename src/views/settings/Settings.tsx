import { Icon } from '@iconify/react';
import CardBox from 'src/components/shared/CardBox';

const Settings = () => {
  return (
    <CardBox className="flex flex-col items-center justify-center text-center py-16">
      <Icon icon="solar:settings-line-duotone" className="text-primary mb-4" height={48} />
      <h5 className="card-title text-xl font-semibold text-gray-900">Settings</h5>
      <p className="text-gray-500 mt-2">Manage your account and preferences.</p>
    </CardBox>
  );
};

export default Settings;
