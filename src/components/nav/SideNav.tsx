// "use client"

// import React, { useState } from 'react'
// import { Button } from '../ui/button'
// import Home from '@/app/page'
// import { BarChart3, CreditCard, LogOut, Settings, X } from 'lucide-react'
// import { Separator } from '@radix-ui/react-dropdown-menu'


// export default function SideNav() {
//     // const [sidebarOpen, setSidebarOpen] = useState(false);
//     const [activeTab, setActiveTab] = useState("generator");
//     return (
//         <>

//             <nav className="space-y-1">
//                 <Button
//                     variant={activeTab === "generator" ? "secondary" : "ghost"}
//                     className="w-full justify-start"
//                     onClick={() => setActiveTab("generator")}
//                 >
//                     <div className="flex items-center">
//                         <Home className="mr-2 h-4 w-4" />
//                         Dashboard
//                     </div>
//                 </Button>

//                 <Button
//                     variant={activeTab === "upgrade" ? "secondary" : "ghost"}
//                     className="w-full justify-start"
//                     onClick={() => setActiveTab("upgrade")}
//                 >
//                     <div className="flex items-center">
//                         <BarChart3 className="mr-2 h-4 w-4" />
//                         Upgrade Plan
//                     </div>
//                 </Button>

//                 <Button
//                     variant={activeTab === "billing" ? "secondary" : "ghost"}
//                     className="w-full justify-start"
//                     onClick={() => setActiveTab("billing")}
//                 >
//                     <div className="flex items-center">
//                         <CreditCard className="mr-2 h-4 w-4" />
//                         Billing
//                     </div>
//                 </Button>

//                 <Button
//                     variant={activeTab === "settings" ? "secondary" : "ghost"}
//                     className="w-full justify-start"
//                     onClick={() => setActiveTab("settings")}
//                 >
//                     <div className="flex items-center">
//                         <Settings className="mr-2 h-4 w-4" />
//                         Settings
//                     </div>
//                 </Button>

//                 <Separator className="my-4" />

//                 <Button
//                     variant="ghost"
//                     className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
//                 >
//                     <div className="flex items-center">
//                         <LogOut className="mr-2 h-4 w-4" />
//                         Logout
//                     </div>
//                 </Button>
//             </nav>

//         </>
//     )
// }
