import {test, expect} from '@playwright/test'

test.skip('test one', async({page}) => {

})

test.fail('test not yet ready', async({page}) => {   

})

test.fixme('test to be fixed ', async({page}) => {   

})

test('test slow - 3 times of default time out ', async({page}) => {   
test.slow()
})

test('test login page @smoke ', async({page}) => {   
    
    })





