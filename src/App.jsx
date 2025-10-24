import {useEffect, useState} from 'react';
import {motion} from 'framer-motion';

export default function App() {
    const [activeMenu, setActiveMenu] = useState('Menu1');

    const submenus = {
        Menu1: ['sub11', 'sub12'],
        Menu2: ['sub21', 'sub22'],
    };

    const [activeSub, setActiveSub] = useState(submenus['Menu1'][0]);

    useEffect(() => {
        setActiveSub(submenus[activeMenu][0]);
    }, [activeMenu]);

    return (
        <div className="min-h-screen flex flex-col">
            {/* Top menu */}
            <header className="bg-white shadow-md p-4 flex space-x-4 justify-center">
                {['Menu1', 'Menu2'].map((menu) => (
                    <button
                        key={menu}
                        onClick={() => setActiveMenu(menu)}
                        className={`px-4 py-2 rounded-lg border transition-colors duration-200 ${
                            activeMenu === menu
                                ? 'bg-blue-600 text-white border-blue-600'
                                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                        }`}
                    >
                        {menu}
                    </button>
                ))}
            </header>

            {/* Body: sidebar + content */}
            <div className="flex flex-1 overflow-hidden">
                {/* Left sidebar submenu */}
                <aside className="w-56 bg-white border-r overflow-auto">
                    <div className="p-4 text-sm font-semibold text-gray-500 uppercase">
                        {activeMenu} submenu
                    </div>
                    <nav className="px-2 pb-4 space-y-1">
                        {submenus[activeMenu].map((sub) => (
                            <button
                                key={sub}
                                onClick={() => setActiveSub(sub)}
                                className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                                    activeSub === sub
                                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                        : 'hover:bg-gray-100 text-gray-700'
                                }`}
                            >
                                {sub}
                            </button>
                        ))}
                    </nav>
                </aside>

                {/* Main content */}
                <main className="flex-1 p-8 overflow-auto">
                    <motion.div
                        key={`${activeMenu}-${activeSub}`}
                        initial={{opacity: 0, y: 10}}
                        animate={{opacity: 1, y: 0}}
                        transition={{duration: 0.25}}
                        className="max-w-3xl mx-auto"
                    >
                        <h1 className="text-2xl font-bold text-gray-800 mb-2">
                            {activeMenu} / {activeSub}
                        </h1>
                        <p className="text-gray-600">
                            Placeholder content for <span className="font-medium">{activeSub}</span> under
                            <span className="font-medium"> {activeMenu}</span>.
                        </p>

                        <div className="mt-6 bg-white rounded-2xl shadow p-6">
                            <h2 className="text-lg font-semibold mb-2">Demo Card</h2>
                            <p className="text-gray-600">Add your widgets, forms, or tables here.</p>
                        </div>
                    </motion.div>
                </main>
            </div>
        </div>
    );
}
