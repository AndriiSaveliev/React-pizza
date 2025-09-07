import Categories from "../components/Categories.jsx";
import Sort from "../components/Sort.jsx";
import Skeleton from "../components/PizzaBlock/Skeleton.jsx";
import PizzaBlock from "../components/PizzaBlock/index.jsx";

import React, { useEffect, useState } from "react";

function Home() {
    const [items, setItems] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [categoryId, setCategoryId] = useState(0);
    const [error, setError] = useState(null);
    const [sortType, setSortType] = useState({
        name: "popularity",
        sortProperty: "rating",
    });
    const [orderType, setOrderType] = useState("asc");

    const categories = ['All', 'Meat', 'Vegetarian', 'Grill', 'Spicy', 'Closed']

    console.log(sortType, categoryId);

    useEffect(() => {
        const ctrl = new AbortController();

        setIsLoading(true);
        setError(null);

        // Собираем URL безопасно
        const url = new URL("https://689dd544ce755fe6978a2cc1.mockapi.io/items");
        // Если categoryId = 0 — показываем все. Если > 0 — фильтруем.
        if (Number(categoryId) > 0) {
            url.searchParams.set("category", String(categoryId));
        }
        url.searchParams.append('order', orderType);
        url.searchParams.append('sortBy', sortType.sortProperty);

        // (опционально) пагинация/сортировка:
        // url.searchParams.set("page", "1");
        // url.searchParams.set("limit", "12");
        // url.searchParams.set("sortBy", "title");
        // url.searchParams.set("order", "asc");

        fetch(url, {
            headers: { "content-type": "application/json" },
            signal: ctrl.signal,
        })
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((data) => {
                setItems(data);
            })
            .catch((err) => {
                if (err.name !== "AbortError") {
                    console.error("Fetch error:", err);
                    setError(err);
                }
            })
            .finally(() => setIsLoading(false));

        window.scrollTo(0, 0);

        return () => ctrl.abort();
    }, [categoryId, sortType, orderType]);

    // Если хочешь логировать актуальные items — логируй в отдельном эффекте:
    // useEffect(() => { console.log("items:", items); }, [items]);

    return (
        <>
            <div className="content__top">
                <Categories value={categoryId}
                            onClickCategory={(i) => setCategoryId(i)}
                            categories={categories}
                />
                <Sort value={sortType}
                      onClickSort={(i) => setSortType(i)}
                      orderType={orderType}
                      onChangeOrder={setOrderType}
                />
            </div>

            <h2 className="content__title">
                {Number(categoryId) > 0 ? `${categories[categoryId]}` : "All Pizzas"}
            </h2>

            <div className="content__items">
                {isLoading && [...Array(6)].map((_, i) => <Skeleton key={i} />)}

                {!isLoading && !error && items.map((obj) => (
                    <PizzaBlock
                        key={obj.id}
                        title={obj.title}
                        price={obj.price}
                        image={obj.imageUrl}
                        sizes={obj.sizes}
                        types={obj.types}
                    />
                ))}

                {!isLoading && error && (
                    <div style={{ padding: 16 }}>Failed to load items: {String(error.message || error)}</div>
                )}
            </div>
        </>
    );
}

export default Home;