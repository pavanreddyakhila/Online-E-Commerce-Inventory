import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { AppRoutingModule } from './app-routing.module';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';

// Remove from declarations
// import { LoginComponent } from './components/login/login.component';
// import { CheckoutComponent } from './components/checkout/checkout.component';
// import { DashboardComponent } from './components/dashboard/dashboard.component';
// import { ProductsComponent } from './components/products/products.component';
// import { CartComponent } from './components/cart/cart.component';
// import { OrderHistoryComponent } from './components/order-history/order-history.component';
// import { ProductListComponent } from './components/product-list/product-list.component';

@NgModule({
  declarations: [
    AppComponent // <-- only AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    // Import standalone components here if needed
    // LoginComponent,
    // CheckoutComponent,
    // DashboardComponent,
    // ProductsComponent,
    // CartComponent,
    // OrderHistoryComponent,
    // ProductListComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
