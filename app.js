require('dotenv').config()
console.log(`Hello ${process.env.SECRET}`);
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const path = require("path")
const methodoverride = require("method-override");
const ejsmate = require("ejs-mate");
const {listingschema,reviewschema} = require("./schema.js");
const wrapAsync = require ("./utils/wrapasync.js");
const ExpressError = require ("./utils/Expresserror.js");
const Review = require("./models/review.js");
const review = require("./models/review.js");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const listings = require("./routes/listing.js");
const reviews = require("./routes/review.js");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
const user = require("./routes/user.js");
//const mongo_url = "mongodb://127.0.0.1:27017/wonderlust";
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const dburl = process.env.ATLASDB_URL;


main()
    .then(() => {
        console.log("connected to db");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(dburl);
}
app.get("/", (req, res) => {
    res.redirect("/listings");
});

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended:true}));
app.use(methodoverride("_method"));
app.engine("ejs",ejsmate);
app.use(express.static(path.join(__dirname, "public")));


const store = MongoStore.create({
    mongoUrl: dburl,
    crypto: {
        secret: process.env.SECRET,
    },
    touchAfter: 24 * 3600,
});

store.on("error", (err) => {
    console.log("SESSION STORE ERROR:", err);
});
const sessionOptions = {
    // store,
    secret:  process.env.SECRET,
    resave: false,
    saveUninitialized: true,

    cookie: {
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    },
};

// app.get(" / ",(req,res) =>{
//     res.send(" hi,i am root");
// });

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    res.locals.redirectUrl = req.session.redirectUrl;
    next();
});


// app.get("/demouser", async (req, res) => {
//     let fakeUser = new User({
//         email: "stuudent@example.com",
//         username: "delta-student",
//     });

//     let registeredUser = await User.register(fakeUser, "helloworld");

//     console.log(registeredUser);
//     res.send(registeredUser);
// });



app.use("/listings", listings );
app.use("/listings/:id/reviews", reviews);
app.use("/",user);


//app.post("/listings", async (req, res) => {
  //  try {
      //  console.log("BODY =", req.body);
       // console.log("LISTING =", req.body.listing);

       // const newListing = new Listing(req.body.listing);

       // await newListing.save();

       // res.redirect("/listings");
   // } catch (err) {
      //  console.log("ERROR =", err);
    //    res.status(500).send(err);
  //  }
//});

//edit

//update
// app.put("/listings/:id",
//     validateListing,
//     wrapAsync(async(req,res) => {
//     if(!req.body.listings){
//         throw new ExpressError (400 ," send valid data for listing")
//     }
//     let{id} = req.params;
//     await Listing.findByIdAndUpdate(id,{...req.body.listing});
//     res.redirect("/listings");;
// }));




   
   // app.get("/", (req, res) => {
    //    res.send("hi,i am root")
   // });

    //app.get ("/testlisting", async(req,res) => {
    // let samplelisting = new listing ({
    //    title : "my new villla",
    //   description : "by the kitchen",
    // price : 1200,
    // location : "goa",
    //country : "india",
    //});
    //    await samplelisting.save();
    //  console.log("sample was saved");
    // res.send("successful testing");
    //});

// app.post("/listings/:Id/reviews",async(req,res)=>{
//     let listing = await listingFindById(req.params.Id);
//     let newReview = new Review(req.body.review);

//     listing.reviews.push(newReview);

//     await newReview.save();
//     await listing.save();

//     console.log("new review saved");
//     res.send("new review saved");
// });


app.use((req, res, next) => {
    next(new ExpressError(400, "Page Not Found"));
});

app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong!" } = err;

    res.status(statusCode).render("error.ejs", { err });
});
   // res.status(statusCode).send(message);


//app.use((err , req , res , next) =>{
    //res.send("somthiing went wrong");
//});

 app.listen(8080, () => {
   console.log("server is listening to port 8080");
 });
 