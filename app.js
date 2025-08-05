 const express=require('express');
 const session=require('express-session');
 const passport=require('passport');
 const GoogleStrategy=require('passport-google-oauth20').Strategy;
 const ejs=require('ejs');
 const path=require('path');

 const app=express();

app.set("view engine","ejs");
app.use(session({
    secret:"key",
    resave:false,
    saveUninitialized:true,
    cookie:{secure:false}
}));
app.use(passport.initialize());
app.use(passport.session());

// connect your application with google auth
passport.use(new GoogleStrategy({
    clientID:"1020776216353-1tg7gc3lb7h4f8bgiioleivssc6nq75t.apps.googleusercontent.com",
    clientSecret:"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",
    callbackURL:"http://localhost:3000/auth/google/callback"
},function(accessToken,refreshToken,profile,cb){
    cb(null,profile);
}));


passport.serializeUser(function(user,cb){
    cb(null,user);
});

passport.deserializeUser(function(obj,cb){
    cb(null,obj);
});


app.use(express.static(path.join(__dirname,"public")));

 app.get("/login",(req,res)=>{
    res.render("login.ejs");
 });

  app.get("/dashboard", (req, res) => {
    if (req.isAuthenticated()) {
        res.render("dashboard.ejs", {
            user: req.user
        });
    } else {
        res.redirect("/login");
    }
});

 app.get("/auth/google",passport.authenticate("google",{scope:["profile","email"]}));

 app.get("/auth/google/callback",passport.authenticate("google",{failureRedirect:"/login"}),async(req,res)=>{
    res.redirect("/dashboard");
 });
 app.listen(3000,()=>{
    console.log("the server has been started working accurately");
 });