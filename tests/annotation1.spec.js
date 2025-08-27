import {test, expect} from '@playwright/test'

test.skip('test one', async({page}) => {

})

test.fail('test not yet ready', async({page}) => {   

})

test('test slow', async({page}) => {   
test.slow()
})

test.fixme('test to be fixed ', async({page}) => {   

})



