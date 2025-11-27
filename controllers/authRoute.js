const router = require('express').Router();
const db = require('../connection/config/db')
const bcrypt = require("bcryptjs")

router.get('/login', (req, res)=>{
    res.render('login' , {error:null})
})

router.post('/login', (req, res)=>{
    
})


router.get('/Register', (req, res)=>{
    res.render('reg', {error:null});
})

router.post('/Register', async (req, res)=>{
   const {email, password, conPassword} = req.body;

   // to check if all the field are fill
   if(!email || !password || !conPassword){
    return res.render("reg", {error: "All fields required"})
   }

   //check if the email exist
   db.query(
      "SELECT * FROM users WHERE email =?", [email],
      async(err, result)=>{
        if(result.length > 0){
            return res.render("reg", {error: "Email already exist"})
        }

      });
      // encrypt password 
      const hashPassword = await bcrypt.hash(password,10);
    //   console.log(hashPassword);

    //save the record into database table
    db.query(
        "INSERT INTO users(email, password)VALUES(?,?)", [email, hashPassword],
        (err)=>{
            if(err)throw err;
            res.redirect('/login')
        }
    );
      
})


module.exports = router;