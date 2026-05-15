<template>
	<view class="profile-page">
		<view class="profile-header">
			<view class="user-info">
				<image class="avatar" :src="userInfo.avatar" mode="aspectFill"></image>
				<view class="info">
					<text class="nickname">{{ userInfo.nickname }}</text>
					<text class="id">ID: {{ userInfo.id }}</text>
				</view>
			</view>
		</view>

		<view class="menu-section">
			<view class="menu-item">
				<text class="menu-icon">📝</text>
				<text class="menu-text">编辑资料</text>
				<text class="menu-arrow">></text>
			</view>
			<view class="menu-item">
				<text class="menu-icon">🔔</text>
				<text class="menu-text">消息通知</text>
				<text class="menu-arrow">></text>
			</view>
			<view class="menu-item">
				<text class="menu-icon">⚙️</text>
				<text class="menu-text">设置</text>
				<text class="menu-arrow">></text>
			</view>
		</view>
	</view>
</template>

<script>
import { auth } from '@/utils'
import { createPlaceholder } from '@/utils/placeholder'

export default {
	data() {
		return {
			userInfo: {
				nickname: '用户昵称',
				avatar: createPlaceholder(100, 100, '#2979FF'),
				id: '123456'
			}
		}
	},
	onLoad() {
		const storedUserInfo = auth.getUserInfo()
		if (storedUserInfo) {
			this.userInfo = { ...this.userInfo, ...storedUserInfo }
		}
	}
}
</script>

<style lang="scss">
.profile-page {
	min-height: 100vh;
	background-color: #F5F5F5;
}

.profile-header {
	background: linear-gradient(135deg, #2979FF 0%, #448AFF 100%);
	padding: 60rpx 30rpx 80rpx;
}

.user-info {
	display: flex;
	align-items: center;
}

.avatar {
	width: 140rpx;
	height: 140rpx;
	border-radius: 50%;
	border: 4rpx solid rgba(255, 255, 255, 0.3);
}

.info {
	margin-left: 30rpx;
}

.nickname {
	display: block;
	font-size: 36rpx;
	color: #FFF;
	font-weight: bold;
	margin-bottom: 10rpx;
}

.id {
	font-size: 26rpx;
	color: rgba(255, 255, 255, 0.8);
}

.menu-section {
	margin-top: 20rpx;
	background-color: #FFF;
}

.menu-item {
	display: flex;
	align-items: center;
	padding: 30rpx;
	border-bottom: 1px solid #F5F5F5;
}

.menu-item:last-child {
	border-bottom: none;
}

.menu-icon {
	font-size: 40rpx;
	margin-right: 20rpx;
}

.menu-text {
	flex: 1;
	font-size: 30rpx;
	color: #333;
}

.menu-arrow {
	font-size: 28rpx;
	color: #999;
}
</style>
