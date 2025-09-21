const express = require("express");
const Product = require("../models/Product");

const router = express.Router();
router.get("/ready-to-wear",async(req,res)=>{
    try {
    const products = await Product.find({
      category: "Women",
      subCategory: "Stitched" 
    });
    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
})

router.get("/unstitched",async(req,res)=>{
    try {
    const products = await Product.find({
      category: "Women",
      subCategory: "Unstitched" 
    });

    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
})

router.get("/western",async(req,res)=>{
    try {
    const products = await Product.find({
      category: "Women",
      subCategory: "Western" 
    });

    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
})

router.get("/sleep-wear",async(req,res)=>{
    try {
    const products = await Product.find({
      category: "Women",
      subCategory: "Sleepwear" 
    });

    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
})

module.exports = router;