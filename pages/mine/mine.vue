<template>
	<view class="mine-page">
		<view class="user-header">
			<view class="user-info" @click="handleUserClick">
				<image class="user-avatar" :src="userInfo.avatar || '/static/logo.png'" mode="aspectFill"></image>
				<view class="user-detail">
					<text class="user-name">{{ userInfo.nickname || '陌生人' }}</text>
					<text class="user-desc" v-if="isLogin">已登录</text>
					<text class="user-phone" v-if="isLogin && userInfo.phone">{{ userInfo.phone }}</text>
				</view>
			</view>
		</view>

		<view class="menu-section" v-if="isLogin">
			<view class="menu-item" @click="goToPage('order')">
				<view class="menu-left">
					<text class="menu-icon">📋</text>
					<text class="menu-text">我的订单</text>
				</view>
				<view class="menu-arrow"></view>
			</view>
			<view class="menu-item" @click="goToPage('address')">
				<view class="menu-left">
					<text class="menu-icon">📍</text>
					<text class="menu-text">收货地址</text>
				</view>
				<view class="menu-arrow"></view>
			</view>
			<view class="menu-item" @click="goToPage('coupon')">
				<view class="menu-left">
					<text class="menu-icon">🎫</text>
					<text class="menu-text">优惠券</text>
				</view>
				<view class="menu-arrow"></view>
			</view>
		</view>

		<view class="menu-section">
			<view class="menu-item" @click="goToPage('help')">
				<view class="menu-left">
					<text class="menu-icon">❓</text>
					<text class="menu-text">帮助中心</text>
				</view>
				<view class="menu-arrow"></view>
			</view>
			<view class="menu-item" @click="goToPage('about')">
				<view class="menu-left">
					<text class="menu-icon">ℹ️</text>
					<text class="menu-text">关于我们</text>
				</view>
				<view class="menu-arrow"></view>
			</view>
		</view>

		<view class="logout-section" v-if="isLogin">
			<view class="logout-btn" @click="handleLogout">退出登录</view>
		</view>
	</view>
</template>

<script>
import { auth } from '@/utils'

export default {
	data() {
		return {
			isLogin: false,
			userInfo: {
				nickname: '',
				avatar: ''
			}
		}
	},
	onLoad() {
		this.checkLoginStatus()
	},
	onShow() {
		this.checkLoginStatus()
	},
	methods: {
		checkLoginStatus() {
			this.isLogin = auth.isLogin()
			if (this.isLogin) {
				const storedUserInfo = auth.getUserInfo()
				if (storedUserInfo) {
					this.userInfo = {
						nickname: storedUserInfo.nickname || '',
						avatar: storedUserInfo.avatar || '',
						phone: storedUserInfo.phone || ''
					}
				}
			} else {
				this.userInfo = {
					nickname: '',
					avatar: '',
					phone: ''
				}
			}
		},
		handleUserClick() {
			this.handleLogin()
		},
		handleLogin() {
			uni.login({
				provider: 'weixin',
				success: (loginRes) => {
					console.log('获取code成功', loginRes.code)
					const mockToken = 'mock_token_' + Date.now()
					auth.setToken(mockToken)
					uni.navigateTo({
						url: '/subpackages/user/edit'
					})
				},
				fail: (err) => {
					console.error('登录失败', err)
					uni.showToast({
						title: '登录失败',
						icon: 'none'
					})
				}
			})
		},
		completeLogin(userInfo) {
			const mockToken = 'mock_token_' + Date.now()
			const info = {
				nickname: userInfo.nickName || '用户' + Math.floor(Math.random() * 10000),
				avatar: userInfo.avatarUrl || 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIj48cmVjdCBmaWxsPSIjMjk3OUZGIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIvPjxyZWN0IGZpbGw9IiNmZmYiIHdpZHRoPSI3MCIgaGVpZ2h0PSI3MCIgeT0iMTUiIHg9IjE1Ii8+PC9zdmc+',
				phone: ''
			}
			auth.setToken(mockToken)
			auth.setUserInfo(info)
			this.userInfo = info
			this.isLogin = true
			uni.showToast({
				title: '登录成功',
				icon: 'success'
			})
		},
		handleLogout() {
			uni.showModal({
				title: '提示',
				content: '确定要退出登录吗？',
				success: (res) => {
					if (res.confirm) {
						auth.logout()
						this.isLogin = false
						this.userInfo = {
							nickname: '',
							avatar: ''
						}
						uni.showToast({
							title: '已退出登录',
							icon: 'success'
						})
					}
				}
			})
		},
		goToPage(type) {
			if (!this.isLogin && ['order', 'address', 'coupon'].includes(type)) {
				uni.showToast({
					title: '请先登录',
					icon: 'none'
				})
				return
			}
			uni.showToast({
				title: `${type}功能开发中`,
				icon: 'none'
			})
		}
	}
}
</script>

<style lang="scss">
.mine-page {
	min-height: 100vh;
	background-color: #F5F5F5;
}

.user-header {
	background: linear-gradient(135deg, #2979FF 0%, #448AFF 100%);
	padding: 60rpx 30rpx 80rpx;
}

.user-info {
	display: flex;
	align-items: center;
}

.user-avatar {
	width: 140rpx;
	height: 140rpx;
	border-radius: 50%;
	border: 4rpx solid rgba(255, 255, 255, 0.3);
	flex-shrink: 0;
}

.user-detail {
	margin-left: 30rpx;
}

.user-name {
	font-size: 36rpx;
	color: #FFF;
	font-weight: bold;
	display: block;
	margin-bottom: 10rpx;
}

.user-desc {
	font-size: 26rpx;
	color: rgba(255, 255, 255, 0.8);
	display: block;
	margin-bottom: 8rpx;
}

.user-phone {
	font-size: 24rpx;
	color: rgba(255, 255, 255, 0.6);
}

.menu-section {
	margin-top: 20rpx;
	background-color: #FFF;
}

.menu-item {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 30rpx;
	border-bottom: 1px solid #F5F5F5;
}

.menu-item:last-child {
	border-bottom: none;
}

.menu-left {
	display: flex;
	align-items: center;
}

.menu-icon {
	font-size: 40rpx;
	margin-right: 20rpx;
}

.menu-text {
	font-size: 30rpx;
	color: #333;
}

.menu-arrow {
	font-size: 28rpx;
	color: #999;
}

.menu-arrow::after {
	content: '>';
}

.logout-section {
	margin-top: 40rpx;
	padding: 0 30rpx;
}

.logout-btn {
	background-color: #FFF;
	padding: 30rpx;
	text-align: center;
	border-radius: 12rpx;
	font-size: 32rpx;
	color: #FF5722;
}
</style>
