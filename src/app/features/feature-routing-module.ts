import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FeaturePages } from './feature-pages/feature-pages';
import { Login } from './login/login';
import { OpenOrder } from './feature-pages/open-order/open-order';
import { OrderList } from './feature-pages/open-order/order-list/order-list';
import { Guard } from '../core/y-guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login',
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'feature-pages',
    component: FeaturePages,
    canActivate: [Guard],
  },
  {
    path: 'orders-page',
    component: OpenOrder,
    canActivate: [Guard],
  },
  {
   path: 'order-list',
    component: OrderList,
    canActivate: [Guard],
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FeatureRoutingModule {}
