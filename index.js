import express from "express";
const app = express();
const PORT = 3000;

app.use(express.json());


let idCounter = 2;


let users = [
    {id: 1, name: "Asad", age: 15},
    {id: 2, name: "Komol", age: 17},
]


function validateUser(name, age) {

        if(!Number.isInteger(age) || age < 1){
        return 'positiv son bolishi kerak'
        }

        if(!name || typeof name !== "string" || name.trim().length < 3){
        return "Name 3 bo'lishi kerak"
        }
    

        return null
}


app.get('/users', (req, res) => {
        let result = [...users];
        
        const minAge = Number(req.query.minAge);
        const maxAge = Number(req.query.maxAge);
       
        if(!isNaN(minAge)) {
        result = result.filter(u => u.age >= minAge);
        }

        if(!isNaN(maxAge)){
        result = result.filter(u => u.age <= maxAge)
        }


        
        res.json({users: result})

})


app.get("/users/:id", (req, res) => {
        const id = Number(req.params.id);

        const user = users.find(u => u.id === id);
        if(!user){
        return res.status(404).json({error: "USER NOT FOUND!"});
        }
        res.json(user)
})



app.post('/users',(req, res) => {
        const {name, age} = req.body;
    
        const error = validateUser(name, age);

        if(error){
        return res.status(400).json({error})
        }

        const newUser = {
            id: ++idCounter,
            name: name.trim(),
            age
        }
        
        users.push(newUser);

        res.status(201).json(newUser)
})


app.put('/users/:id', (req, res) => {
        const id = Number(req.params.id);
        const {name, age} = req.body;
        const user = users.find(u => u.id === id);


        if(!user){
        return res.status(404).json({error: "USER NOT FOUND!"});
        }
        
        const error = validateUser(name, age);

        if(error){
        return res.status(400).json({error});
        }
    
        user.name = name.trim();
        user.age = age;

        res.json(user);

})


app.delete("/users/:id",(req, res) => {
        const id = Number(req.params.id);

        const index = users.findIndex(u => u.id === id);

        if(index === -1){
        return res.status(404).json({error: "User Not Found!"});
        }
    
        const deletedUser = users.splice(index, 1);

        res.json({deleted: deletedUser[0]});

});



app.listen(PORT, () => {
        console.log(`server running on http://localhost:${PORT}`);  
})