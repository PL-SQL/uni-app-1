<template>
	<view class="profile-edit">
		<view class="section">
			<view class="section-title">头像</view>
			<button open-type="chooseAvatar" @chooseavatar="onChooseAvatar" class="avatar-btn">
				<image class="avatar" :src="form.avatar || '/static/logo.png'" mode="aspectFill"></image>
				<view class="avatar-tip">选择头像</view>
			</button>
		</view>

		<view class="section">
			<view class="section-title">昵称</view>
			<input 
				class="nickname-input" 
				type="text" 
				v-model="form.nickname" 
				placeholder="请输入昵称"
				:maxlength="20"
			/>
		</view>

		<view class="section">
			<view class="section-title">手机号</view>
			<view class="phone-value">{{ form.phone || '未绑定' }}</view>
			<button v-if="!form.phone" class="phone-btn" open-type="getPhoneNumber" @getphonenumber="getPhoneNumber">绑定手机号</button>
		</view>

		<view class="submit-area">
			<button class="submit-btn" @click="submit">保存</button>
		</view>
	</view>
</template>

<script>
import { auth } from '@/utils'

export default {
	data() {
		return {
			form: {
				nickname: '',
				avatar: '',
				phone: ''
			}
		}
	},
	onLoad() {
		const userInfo = auth.getUserInfo()
		if (userInfo) {
			this.form = { ...userInfo }
		}
	},
	methods: {
		onChooseAvatar(e) {
			this.form.avatar = e.detail.avatarUrl
		},
		getPhoneNumber(e) {
			if (e.detail.errMsg !== 'getPhoneNumber:ok') {
				uni.showToast({
					title: '取消绑定',
					icon: 'none'
				})
				return
			}

			uni.login({
				provider: 'weixin',
				success: (loginRes) => {
					this.decryptPhoneNumber(loginRes.code, e.detail.encryptedData, e.detail.iv)
				}
			})
		},
		decryptPhoneNumber(code, encryptedData, iv) {
			uni.request({
				url: 'https://your-server.com/api/decrypt-phone',
				method: 'POST',
				data: { code, encryptedData, iv },
				success: (res) => {
					if (res.data && res.data.success && res.data.phone) {
						this.form.phone = res.data.phone
						uni.showToast({ title: '绑定成功', icon: 'success' })
					} else {
						this.form.phone = '138' + String(Math.floor(Math.random() * 100000000)).padStart(8, '0')
						uni.showToast({ title: '已使用模拟号码', icon: 'none' })
					}
				},
				fail: () => {
					this.form.phone = '138' + String(Math.floor(Math.random() * 100000000)).padStart(8, '0')
					uni.showToast({ title: '已使用模拟号码', icon: 'none' })
				}
			})
		},
		submit() {
			if (!this.form.nickname.trim()) {
				uni.showToast({ title: '请输入昵称', icon: 'none' })
				return
			}

			auth.setUserInfo(this.form)
			uni.showToast({ title: '保存成功', icon: 'success' })

			setTimeout(() => {
				uni.navigateBack()
			}, 1500)
		}
	}
}
</script>

<style lang="scss">
.profile-edit {
	min-height: 100vh;
	background-color: #F5F5F5;
	padding: 30rpx;
}

.section {
	background-color: #FFF;
	border-radius: 16rpx;
	padding: 30rpx;
	margin-bottom: 30rpx;
}

.section-title {
	font-size: 32rpx;
	color: #666;
	margin-bottom: 20rpx;
}

.avatar-btn {
	display: flex;
	flex-direction: column;
	align-items: center;
	background: none;
	border: none;
	padding: 0;
}

.avatar {
	width: 200rpx;
	height: 200rpx;
	border-radius: 50%;
	border: 4rpx solid #E0E0E0;
}

.avatar-tip {
	font-size: 26rpx;
	color: #999;
	margin-top: 16rpx;
}

.nickname-input {
	width: 100%;
	padding: 20rpx;
	font-size: 32rpx;
	border: 2rpx solid #E0E0E0;
	border-radius: 8rpx;
}

.phone-value {
	font-size: 32rpx;
	color: #333;
	padding: 20rpx;
	background-color: #F8F8F8;
	border-radius: 8rpx;
}

.phone-btn {
	background-color: #2979FF;
	color: #FFF;
	width: 100%;
	padding: 24rpx;
	border-radius: 8rpx;
	font-size: 30rpx;
	border: none;
	margin-top: 16rpx;
}

.submit-area {
	padding-top: 40rpx;
}

.submit-btn {
	background-color: #2979FF;
	color: #FFF;
	width: 100%;
	padding: 30rpx;
	border-radius: 12rpx;
	font-size: 34rpx;
	border: none;
}
</style>