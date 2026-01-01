const categoryModel = require('../models/Category');
const newsModel = require('../models/News');
const settingModel = require('../models/Setting');
//const NodeCache = require('node-cache')
//const cache = new NodeCache();

const loadCommonData = async (req,res,next) => {
  try{
    /*
    //Code for cache
    
    var latestNews = cache.get('latestNewsCache')
    var categories = cache.get('categoriesCache')
    var settings = cache.get('settingCache')

    if(!latestNews && !categories && !settings) {
      //.lean() very important for caching
      //without .lean() => fetch data is mogoodb document hard to cache
      //with .lean() => fetch data is JS object easy to cache
      
      settings = await settingModel.findOne().lean()

      latestNews = await newsModel.find()
                          .populate('category',{'name':1, 'slug':1})
                          .populate('author','fullname')
                          .sort({createdAt: -1}).limit(5).lean()
        
      const categoriesInUse = await newsModel.distinct('category')   
      categories = await categoryModel.find({'_id':{$in:categoriesInUse}}).lean()

      cache.set('latestNewsCache', latestNews, 60 * 60) //60sec * 60 => 3600 sec => 1 hr
      cache.set('categoriesCache', categories, 3600)
      cache.set('settingCache', settings, 3600)
    
    */
   /*......................................................*/
    const settings = await settingModel.findOne()
      
    const latestNews = await newsModel.find()
                            .populate('category',{'name':1, 'slug':1})
                            .populate('author','fullname')
                            .sort({createdAt: -1}).limit(5)
    
    const categoriesInUse = await newsModel.distinct('category')   
    const categories = await categoryModel.find({'_id':{$in:categoriesInUse}}) 
    /*......................................................*/
    
    res.locals.settings = settings
    res.locals.latestNews = latestNews
    res.locals.categories = categories

    next()
  }catch(error){
    next(error)
  }
}

module.exports = loadCommonData