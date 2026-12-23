import express from 'express';
import bodyParser from 'body-parser';
import pg from 'pg';

const app = express();
const port = 3000;

const db = new pg.Client({
    user: "postgres",
    host: "localhost",
    database: "my_store",
    password: "Yuliia2005//",
    port: 5432,
});

db.connect();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

let categories = [
    {id: 1, name: "Phones"},
    {id: 2, name: "Laptops"},
];
let currentCategory = categories[0];

async function getCurrentCategory(name){
    const result = await db.query(
        "SELECT * FROM categories WHERE LOWER(name) = LOWER($1)",
        [name]
    );
    return result.rows[0];
}

app.get('/', (req, res ) =>{
    try{
        res.render('index.ejs');
    } catch (err){
        console.error(err);
        res.status(500).send("Internal Server Error");
    }
});

app.get('/category', async (req, res ) => {
    try{
        const categoryName = req.query.category;
        const category = await getCurrentCategory(categoryName);
        console.log(categoryName);
        console.log(category);
        const products = await db.query(
            "SELECT * FROM products WHERE category_id = $1",
            [category.id]
        );
        res.render('index.ejs', {
            category: category,
            products: products.rows,
        });
        console.log(products.rows);
    }catch(err){
        console.error(err);
        res.status(500).send("Internal Server Error");
    }

});


app.post('/add', async (req, res ) =>{
    const input = req.body.value;
});


app.listen(port, () => {
    console.log(`Listening on port ${port}`);
})