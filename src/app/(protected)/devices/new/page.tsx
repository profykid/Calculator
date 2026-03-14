import { DeviceForm } from '@/components/forms/device-form';

export default function NewDevicePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Create device</h1>
      <DeviceForm />
    </div>
  );
}
