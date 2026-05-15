<template>
	<view class="index-page">
		<swiper class="banner-swiper" :indicator-dots="true" :autoplay="true" :interval="3000" :duration="500" indicator-color="rgba(255,255,255,0.5)" indicator-active-color="#2979FF">
			<swiper-item v-for="(item, index) in bannerList" :key="index">
				<image class="banner-image" :src="item.image" mode="aspectFill"></image>
			</swiper-item>
		</swiper>

		<view class="notice-bar">
			<view class="notice-icon">📢</view>
			<scroll-view class="notice-scroll" scroll-x="true" :scroll-with-animation="true">
				<text class="notice-text">{{ noticeText }}</text>
			</scroll-view>
		</view>

		<view class="location-section">
			<view v-if="locationStatus === 'loading'" class="location-info">
				<text class="location-text">📍 定位中...</text>
			</view>
			<view v-else-if="locationStatus === 'success'" class="location-info">
				<text class="location-text">📍 {{ location.address || `纬度: ${location.latitude}, 经度: ${location.longitude}` }}</text>
			</view>
			<view v-else-if="locationStatus === 'failed'" class="location-info">
				<text class="location-text">📍 定位失败</text>
				<button class="retry-btn" @click="requestLocation">重新获取</button>
			</view>
			<button v-else class="location-btn" @click="requestLocation">📍 开启位置服务</button>
		</view>

		<view class="list-container">
			<view class="list-title">
				<text class="title-text">热门推荐</text>
				<text class="more-text">更多 ></text>
			</view>

			<view class="list-item" v-for="(item, index) in listData" :key="index" @click="goDetail(item.id)">
				<image class="item-image" :src="item.image" mode="aspectFill"></image>
				<view class="item-content">
					<text class="item-title text-ellipsis-2">{{ item.title }}</text>
					<view class="item-bottom">
						<text class="item-price">¥{{ item.price }}</text>
						<text class="item-date">{{ item.date }}</text>
					</view>
				</view>
			</view>

			<view class="load-more" v-if="hasMore">
				<text>加载更多...</text>
			</view>
			<view class="no-more" v-else>
				<text>没有更多了</text>
			</view>
		</view>
	</view>
</template>

<script>
import { auth } from '@/utils'
import { createPlaceholder, colors } from '@/utils/placeholder'

export default {
	data() {
		return {
			bannerList: [
				{ id: 1, image: createPlaceholder(750, 300, colors[0]) },
				{ id: 2, image: createPlaceholder(750, 300, colors[1]) },
				{ id: 3, image: createPlaceholder(750, 300, colors[2]) }
			],
			noticeText: '欢迎使用uni-app模板，这是一条公告信息！',
			listData: [],
			page: 1,
			pageSize: 10,
			hasMore: true,
			location: null,
			locationStatus: 'not-set'
		}
	},
	onLoad() {
		this.loadData()
	},
	onPullDownRefresh() {
		this.refresh()
	},
	onReachBottom() {
		this.loadMore()
	},
	methods: {
		loadData() {
			const mockData = []
			for (let i = 0; i < 10; i++) {
				mockData.push({
					id: i + 1,
					title: `这是第${i + 1}条热门推荐商品信息，标题可能会很长需要截断显示`,
					price: (Math.random() * 100 + 10).toFixed(2),
					date: '2024-01-01',
					image: createPlaceholder(200, 200, colors[i % colors.length])
				})
			}
			this.listData = mockData
			this.page = 1
			this.hasMore = true
		},
		refresh() {
			this.loadData()
			setTimeout(() => {
				uni.stopPullDownRefresh()
			}, 500)
		},
		loadMore() {
			if (!this.hasMore) return
			const mockData = []
			const startId = this.page * 10 + 1
			for (let i = 0; i < 10; i++) {
				mockData.push({
					id: startId + i,
					title: `这是第${startId + i}条热门推荐商品信息，标题可能会很长需要截断显示`,
					price: (Math.random() * 100 + 10).toFixed(2),
					date: '2024-01-01',
					image: createPlaceholder(200, 200, colors[(startId + i) % colors.length])
				})
			}
			this.listData = [...this.listData, ...mockData]
			this.page++
			if (this.page > 3) {
				this.hasMore = false
			}
		},
		goDetail(id) {
			uni.navigateTo({
				url: `/pages/detail/detail?id=${id}`
			})
		},
		requestLocation() {
			this.locationStatus = 'loading'
			uni.showModal({
				title: '位置授权',
				content: '需要获取您的位置信息以提供更好的服务',
				success: (modalRes) => {
					if (modalRes.confirm) {
						uni.getLocation({
							type: 'gcj02',
							success: (res) => {
								console.log('获取位置成功', res)
								this.location = {
									latitude: res.latitude,
									longitude: res.longitude,
									address: ''
								}
								this.locationStatus = 'success'
								this.getAddress(res.latitude, res.longitude)
							},
							fail: (err) => {
								console.log('获取位置失败', err)
								this.locationStatus = 'failed'
								uni.showModal({
									title: '提示',
									content: '位置获取失败，请检查是否已授权',
									success: (res) => {
										if (res.confirm) {
											uni.openSetting({
												success: (settingRes) => {
													if (settingRes.authSetting['scope.userLocation']) {
														this.requestLocation()
													}
												}
											})
										}
									}
								})
							}
						})
					}
				}
			})
		},
		getAddress(lat, lng) {
			uni.request({
				url: `https://apis.map.qq.com/ws/geocoder/v1/?location=${lat},${lng}&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77`,
				success: (res) => {
					if (res.data && res.data.result) {
						this.location.address = res.data.result.address
					}
				},
				fail: () => {
					console.log('获取地址失败')
				}
			})
		}
	}
}
</script>

<style lang="scss">
.index-page {
	min-height: 100vh;
	background-color: #F5F5F5;
}

.banner-swiper {
	width: 100%;
	height: 300rpx;
}

.banner-image {
	width: 100%;
	height: 100%;
}

.notice-bar {
	display: flex;
	align-items: center;
	padding: 20rpx 30rpx;
	background-color: #FFF8E1;
	margin: 20rpx;
	border-radius: 8rpx;
}

.location-section {
	padding: 0 30rpx;
	margin-bottom: 20rpx;
}

.location-btn {
	background-color: #2979FF;
	color: #FFF;
	width: 100%;
	padding: 24rpx;
	border-radius: 12rpx;
	font-size: 32rpx;
	border: none;
	display: flex;
	align-items: center;
	justify-content: center;
}

.location-info {
	background-color: #FFF;
	padding: 24rpx;
	border-radius: 12rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.location-text {
	font-size: 32rpx;
	color: #333;
}

.retry-btn {
	background-color: #2979FF;
	color: #FFF;
	padding: 16rpx 32rpx;
	border-radius: 8rpx;
	font-size: 28rpx;
	border: none;
}

.notice-icon {
	font-size: 32rpx;
	margin-right: 20rpx;
}

.notice-scroll {
	flex: 1;
	white-space: nowrap;
}

.notice-text {
	font-size: 28rpx;
	color: #FF6F00;
}

.list-container {
	padding: 0 20rpx;
}

.list-title {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 20rpx 10rpx;
}

.title-text {
	font-size: 32rpx;
	font-weight: bold;
	color: #333;
}

.more-text {
	font-size: 26rpx;
	color: #999;
}

.list-item {
	display: flex;
	padding: 20rpx;
	background-color: #FFF;
	border-radius: 12rpx;
	margin-bottom: 20rpx;
}

.item-image {
	width: 200rpx;
	height: 200rpx;
	border-radius: 8rpx;
	flex-shrink: 0;
}

.item-content {
	flex: 1;
	margin-left: 20rpx;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
}

.item-title {
	font-size: 30rpx;
	color: #333;
	line-height: 1.5;
}

.item-bottom {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.item-price {
	font-size: 32rpx;
	color: #FF5722;
	font-weight: bold;
}

.item-date {
	font-size: 24rpx;
	color: #999;
}

.load-more,
.no-more {
	padding: 30rpx;
	text-align: center;
	font-size: 26rpx;
	color: #999;
}
</style>
