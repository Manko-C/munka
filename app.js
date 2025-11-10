var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
const OrszagRouter = require('./routes/Orszag_routes')
const cors = require('cors')
var corsOption = {origin: "*"};
const app = express();
app.use(cors(corsOption))


app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/', indexRouter);
app.use('/orszagok', OrszagRouter)
app.use('/users', usersRouter);

module.exports = app;
