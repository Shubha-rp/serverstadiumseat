const express=require('express')

const {sinup,login}=require('../Controllers/usercontroller')

const urouter=express.Router()


urouter.route('/sinup').post(sinup)
urouter.route('/login').post(login)


 

module.exports=urouter