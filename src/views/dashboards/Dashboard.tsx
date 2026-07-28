import { Dropdown } from 'flowbite-react';
import { Icon } from '@iconify/react';
import { useApp } from 'src/context/AppContext';

// ===========================|| AI-Rewrite Pro Dashboard ||=========================== //

interface RecentDoc {
  name: string;
  status: string;
  created: string;
}

const recentDocuments: RecentDoc[] = [
  { name: 'AI-Rewrite Contest', status: 'Completed', created: 'Jun 24, 2026' },
  { name: 'AI-Rewrite Pro Documents', status: 'In Progress', created: 'Jun 23, 2026' },
  { name: 'Blog Draft v2', status: 'Completed', created: 'Jun 21, 2026' },
  { name: 'Marketing Copy', status: 'Draft', created: 'Jun 20, 2026' },
];

// Dynamic colored pill per status value.
const statusBadgeClass: Record<string, string> = {
  Completed: 'bg-emerald-100 text-emerald-700',
  'In Progress': 'bg-amber-100 text-amber-700',
  Draft: 'bg-gray-100 text-gray-700',
};

const StatusBadge = ({ status }: { status: string }) => (
  <span
    className={`px-3 py-1 text-xs font-semibold rounded-full ${
      statusBadgeClass[status] ?? 'bg-gray-100 text-gray-700'
    }`}
  >
    {status}
  </span>
);

const Dashboard = () => {
  const { showToast } = useApp();

  return (
    <div className="bg-slate-50/50 p-8 rounded-xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">AI-Rewrite Pro</p>
      </div>

      {/* Analytics cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {/* Words Processed */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="bg-cyan-50 text-cyan-600 p-2 rounded-xl w-fit">
            <Icon icon="solar:document-text-line-duotone" height={24} />
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-4">120,300</p>
          <p className="text-sm text-gray-500 mt-1">Words Processed</p>
        </div>

        {/* Grammatical Errors */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="bg-rose-50 text-rose-600 p-2 rounded-xl w-fit">
            <Icon icon="solar:danger-triangle-line-duotone" height={24} />
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-4">0</p>
          <p className="text-sm text-gray-500 mt-1">Grammatical Errors</p>
        </div>

        {/* Credit Usage */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="bg-amber-50 text-amber-600 p-2 rounded-xl w-fit">
            <Icon icon="solar:card-recive-line-duotone" height={24} />
          </div>
          <p className="font-semibold text-gray-800 mt-4">Credit Usage 83%</p>
          <div className="w-full bg-gray-100 h-2 rounded-full mt-3">
            <div className="bg-teal-500 h-2 rounded-full" style={{ width: '83%' }} />
          </div>
        </div>
      </div>

      {/* Split content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Recent Documents table */}
        <div className="bg-white rounded-2xl p-6 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Recent Documents</h2>
            <Dropdown
              label=""
              dismissOnClick
              renderTrigger={() => (
                <span className="text-sm text-gray-500 hover:text-gray-700 cursor-pointer flex items-center gap-1">
                  All Recents
                  <Icon icon="solar:alt-arrow-down-linear" height={14} />
                </span>
              )}
            >
              <Dropdown.Item>All Recents</Dropdown.Item>
              <Dropdown.Item>Completed</Dropdown.Item>
              <Dropdown.Item>In Progress</Dropdown.Item>
              <Dropdown.Item>Draft</Dropdown.Item>
            </Dropdown>
          </div>

          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-xs uppercase tracking-wider text-gray-400">
                <th className="font-semibold py-3">Name</th>
                <th className="font-semibold py-3">Status</th>
                <th className="font-semibold py-3">Created</th>
              </tr>
            </thead>
            <tbody>
              {recentDocuments.map((doc) => (
                <tr key={doc.name} className="border-t border-gray-100">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <Icon icon="solar:document-line-duotone" className="text-gray-400" height={20} />
                      <span className="text-sm font-medium text-gray-800">{doc.name}</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <StatusBadge status={doc.status} />
                  </td>
                  <td className="py-3">
                    <span className="text-sm text-gray-500">{doc.created}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* New Document card */}
        <div className="bg-white rounded-2xl p-8 shadow-sm lg:col-span-1 flex flex-col items-center justify-center text-center border-2 border-dashed border-gray-200 hover:border-purple-300 transition-all">
          <Icon icon="solar:document-add-line-duotone" className="text-teal-500" height={56} />
          <h3 className="font-bold text-gray-900 mt-4">New Document</h3>
          <p className="text-sm text-gray-500 mt-1">Create a new document</p>
          <button
            type="button"
            onClick={() => showToast('Toast notification recognized')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-6 rounded-xl shadow-md transition-colors w-full mt-4 cursor-pointer"
          >
            New Document
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
