import Vue from 'vue'
import Vuex from 'vuex'
import getters from '@/store/getters'
import app from '@/store/modules/app'
import user from '@/store/modules/user'
import permission from '@/store/modules/permission'
import settings from '@/store/modules/settings'
import tagsView from '@/store/modules/tagsView'
import errorLog from '@/store/modules/errorLog'

Vue.use(Vuex)

const store = new Vuex.Store({
  modules: {
    app,
    errorLog,
    permission,
    settings,
    tagsView,
    user
  },
  getters
})

export default store
