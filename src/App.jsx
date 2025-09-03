import "./scss/app.scss";
import Header from "./components/Header";
import Sort from "./components/Sort";
import Categories from "./components/Categories";
import PizzaBlock from "./components/PizzaBlock";

function App() {
  return (
    <div class="wrapper">
      <Header />
      <div class="content">
        <div class="container">
          <div class="content__top">
            <Categories />
            <Sort />
          </div>
          <h2 class="content__title">Все пиццы</h2>
          <div class="content__items">
            <PizzaBlock title="Чизбургер-пицца" price="500" />
            <PizzaBlock title="Сырная " price="329" />
            <PizzaBlock title="Ветчина и сыр " price="389" />
            <PizzaBlock title="Двойной цыпленок" price="389" />
            <PizzaBlock title="Жюльен" price="479" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
