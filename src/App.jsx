import TodoApp from "./TodoApp";
import Auth from "./Auth";
import SearchList from "./SearchList";
import CounterUndo from "./CounterUndo";
import Theme from "./Theme";
import Pagination from "./Pagination";
import FormValidation from "./FormValidation";
import Tabs from "./Tabs";
import StarRating from "./StarRating";
import './App.css'
import {
  ShoppingCart,
  PasswordStrength,
  Timer,
  Accordion,
  DependentDropdown,
  InputField,
  Notification,
  ControlledForm,
  HighlightSearch,
  Sidebar
} from "./Task";
import { Dashboard, CharCounter, FileUpload, CheckboxList, Stepper, CurrencyConverter, ToggleSwitch, SortList, Quiz, Button } from "./Task2.jsx";
import { SearchFilter, DataTable, Countdown, ResetForm, LikeDislike, Loader, TooltipButton, Breadcrumb, ImageSlider, Navbar } from "./Task3.jsx";

import { 
  NotesApp,
  SimpleAuth,
  PasswordToggle,
  ProductCard,
  SearchHistory,
  ModalConfirm,
  TextFormatter,
  ColorPicker,
  ExpenseTracker,
  FormListFilter
} from "./Task4.jsx";

export default function App() {
  return (
    <div>
      <h1>React Mini Apps (1–10)</h1>

      <TodoApp />
      <Auth />
      <SearchList />
      <CounterUndo />
      <Theme />
      <Pagination />
      <FormValidation />
      <Tabs />
      <StarRating />
<h1>React Mini Apps (11–20)</h1>
      <ShoppingCart />
      <PasswordStrength />
      <Timer />
      <Accordion />
      <DependentDropdown />
      <InputField />
      <Notification />
      <ControlledForm />
      <HighlightSearch />
      <Sidebar />
      <h1>React Mini Apps (21-30)</h1>
      <Dashboard/>
      <CharCounter/>
      <FileUpload/>
      <CheckboxList/><Stepper/><CurrencyConverter/><ToggleSwitch/><SortList/><Quiz/><Button/>

      <h1>31-40</h1>
       <SearchFilter />
  <DataTable />
  <Countdown />
  <ResetForm />
  <LikeDislike />
  <Loader />
  <TooltipButton />
  <Breadcrumb />
  <ImageSlider />
  <Navbar />

      <h1>41-50</h1>

   <NotesApp />
  <SimpleAuth />
  <PasswordToggle />
  <ProductCard name="Demo Product" price={99} />
  <SearchHistory />
  <ModalConfirm 
    message="Are you sure?" 
    onConfirm={() => alert("Confirmed!")} 
    onCancel={() => alert("Cancelled!")} 
  />
  <TextFormatter />
  <ColorPicker />
  <ExpenseTracker />
  <FormListFilter />
    </div>
  );
}