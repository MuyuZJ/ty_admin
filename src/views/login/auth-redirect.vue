<script>
// 用于 OAuth 登录流程中，当用户通过第三方服务进行登录后，服务会重定向回一个指定的 URL，并附加一个验证码或其他授权信息。
// 这个组件捕获这些信息，以便其他部分的应用可以使用这些信息来完成登录或授权流程。
export default {
  name: 'AuthRedirect',
  created() {
    const hash = window.location.search.slice(1)
    if (window.localStorage) {
      window.localStorage.setItem('x-admin-oauth-code', hash)
      window.close()
    }
  },
  render: function(h) {
    return h() // 避免警告信息
  }
}
</script>
