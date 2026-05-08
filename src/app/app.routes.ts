import { Routes } from '@angular/router';
import { Login } from './login/login';
import { SystemManager } from './system-manager/system-manager';
import { Admin } from './admin/admin';
import { Employee } from './employee/employee';
import { AddOrganization } from './add-organization/add-organization';
import { AddEmployee } from './add-employee/add-employee';
import { CreateStocks } from './create-stocks/create-stocks';
import { ManageStocks } from './manage-stocks/manage-stocks';
import { ViewEmployeeDetails } from './view-employee-details/view-employee-details';
import { ViewOrganizationDetails } from './view-organization-details/view-organization-details';
import { BuySellModal } from './buy-sell-modal/buy-sell-modal';
import { ViewAdminDetails } from './view-admin-details/view-admin-details';
import { ViewStocks } from './view-stocks/view-stocks';
import { TransactionHistory } from './transaction-history/transaction-history';
import { Home } from './home/home';
import { ForgotPassword } from './forgot-password/forgot-password';


export const routes: Routes = [
    { path: '', component: Home},
    {path : 'login' ,component:Login},
    {path:'system-manager',component:SystemManager},
    {path:'sys-man/add-emp',component:AddEmployee},
    {path:'sys-man/add-org',component:AddOrganization},
    {path:'sys-man/view-emp',component:ViewEmployeeDetails},
    {path:'sys-man/view-org',component:ViewOrganizationDetails},
    {path:'sys-man/view-ad',component:ViewAdminDetails},
    {path:'admin',component:Admin},
    {path:'employee',component:Employee},
    { path: 'add-organization', component: AddOrganization },
    { path: 'add-employee', component: AddEmployee },
    { path: 'admin/create-stock', component: CreateStocks },
    { path: 'admin/manage-stock', component: ManageStocks },
    {path: 'employee', component:Employee},
    {path: 'employee/stocks', component:ViewStocks},
    {path: 'employee/transactions', component:TransactionHistory},
    {path : 'buy-sell-model', component:BuySellModal},
    { path: 'ForgotPassword', component: ForgotPassword}
];
