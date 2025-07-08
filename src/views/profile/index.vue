<script setup>

</script>

<template>
  <div class="outer">
    <el-row gutter="30">
      <el-col :span="7" class="profile-part">
      </el-col>
      <el-col :span="17">
        <div class="grid-content ep-bg-purple" />
      </el-col>
    </el-row>
  </div>
</template>

<style scoped lang="scss">
.outer {
  padding: 20px;
  box-sizing: border-box;
}

.el-row {
  margin-bottom: 20px;
}

.el-row:last-child {
  margin-bottom: 0;
}

.el-col {
  border-radius: 4px;
}

.grid-content {
  border-radius: 4px;
  min-height: 10vh;
  height: 100%;
}

.ep-bg-purple {
  background: #d3dce6;
}

.ep-bg-purple-light {
  background: #e9eef3;
}

.profile-part {
  padding: 30px;
}
</style>
