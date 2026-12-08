const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Event = mongoose.model('Event');

const passport = require('passport');
const User = mongoose.model('User');

/* Home page */
/*router.get('/', function(req, res) {
    res.render('index', { title: 'Campus Connect' });
}); */

router.get('/create', (req, res) => {
    res.render('create', {
        title: 'Create Event'
    });
});

/*Home page with two upcoming events*/
router.get('/', async function(req,res) {
    try {
        /*Waits to find events to list, limit of two events*/
        const events = await Event.find().limit(4);
        res.render('index', {
            title: 'Campus Connect',
            upcomingEvents: events
        })
    } catch(err) {
        /*Displays empty list if error occurs*/
        console.log(err)
        res.render('index', {
            title: 'Campus Connect',
            upcomingEvents: []
        })
    }
})

/*Display Login Page (testing)*/
router.get('/login', function(req,res) {
    res.render('login', {
        title: 'Login',
        messages: req.flash('error')
    });
});

/*Handle login form submission*/
router.post(
    '/login',
    passport.authenticate('local', {
        successRedirect: '/', // Redirect to home page on successful login
        failureRedirect: '/login', // Return to login page if login fails
        failureFlash: true // Store passport failure message in flash
    })
);

/*Display Register page (testing)*/
router.get('/register', function(req,res) {
    res.render('register', {
        title: 'Register'
    });
});

/* Handle register form submission */
router.post('/register', async function(req, res, next) {
    try {
        //Create new user instance 
        const newUser = new User({
            username: req.body.username,
            email: req.body.email,
            displayName: req.body.displayName
        });

        //Register the user with passport-local-mongoose (password hashing and salting)
        const registeredUser = await User.register(newUser, req.body.password);

        //Aut(omatically log newly registered user into sesson
        req.login(registeredUser, function(err) {
            if (err) {
                return next(err);
            }
            // Redirect to home page after registration and login
            return res.redirect('/');
    });
    } catch (err) {
        console.log(err);

        // Provide error message or message that user exists
        if (err.name === 'UserExistsError') {
            req.flash('registerMessage', 'A user with that username already exists.');
        } else {
            req.flash('registerMessage', err.message || 'Unable to register account.')
        }

        // Redirect back to /register
        return res.redirect('/register');
    }
});

/*Handle Logout*/
router.get('/logout', function(req, res, next) {
    req.logout(function(err) {
        if (err) {
            return next(err);
        }
        // Redirect back to home page
        res.redirect('/');
    });
});

/* Events Dashboard */
router.get('/events', function(req, res) {

    Event.find()
        .then(function(events) {

            res.render('events', {
                title: 'Events Dashboard',
                events: events
            });

        })
        .catch(function(err) {

            console.log(err);
            res.send('Error loading events');

        });

});

/* Post Event Creation */
router.post('/create', async function(req,res) {
    /*Create new document when using form fields in req.body*/
    try {
        const newEvent = new Event({
            name: req.body.name,
            description: req.body.description,
            time: req.body.time,
            date: req.body.date,
            location: req.body.location,
        });
        /*Wait for Mongoose to save event in Document*/
        await newEvent.save();
        /*Redirect to events dashboard after save*/
        res.redirect('/events')
    } catch (err) {
        console.log(err)
        res.status(500).send('Error creating event')
    }
    });

module.exports = router;