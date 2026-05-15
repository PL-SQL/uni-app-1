<template>
	<view class="detail-page">
		<swiper class="detail-swiper" :indicator-dots="true" indicator-color="rgba(255,255,255,0.5)" indicator-active-color="#2979FF">
			<swiper-item v-for="(item, index) in imageList" :key="index">
				<image class="detail-image" :src="item" mode="aspectFill"></image>
			</swiper-item>
		</swiper>

		<view class="detail-info">
			<view class="price-row">
				<text class="price">¥{{ goodsInfo.price }}</text>
				<text class="original-price">¥{{ goodsInfo.originalPrice }}</text>
			</view>
			<text class="title">{{ goodsInfo.title }}</text>
			<view class="meta-row">
				<text class="sales">已售{{ goodsInfo.sales }}件</text>
				<text class="date">{{ goodsInfo.date }}</text>
			</view>
		</view>

		<view class="detail-section">
			<view class="section-title">商品详情</view>
			<view class="section-content">
				<image class="content-image" :src="detailImages[0]" mode="widthFix"></image>
				<image class="content-image" :src="detailImages[1]" mode="widthFix"></image>
			</view>
		</view>

		<view class="bottom-bar">
			<view class="bar-left">
				<view class="bar-icon" @click="goHome">
					<text>🏠</text>
					<text class="icon-text">首页</text>
				</view>
				<view class="bar-icon" @click="goCart">
					<text>🛒</text>
					<text class="icon-text">购物车</text>
				</view>
			</view>
			<view class="bar-right">
				<view class="bar-btn btn-cart" @click="addToCart">加入购物车</view>
				<view class="bar-btn btn-buy" @click="buyNow">立即购买</view>
			</view>
		</view>
	</view>
</template>

<script>
import { createPlaceholder, colors } from '@/utils/placeholder'

export default {
	data() {
		return {
			goodsId: null,
			imageList: [
				createPlaceholder(750, 750, colors[0]),
				createPlaceholder(750, 750, colors[1]),
				createPlaceholder(750, 750, colors[2])
			],
			detailImages: [
				createPlaceholder(750, 600, '#E3F2FD'),
				createPlaceholder(750, 600, '#E8F5E9')
			],
			goodsInfo: {
				id: 1,
				price: '99.00',
				originalPrice: '199.00',
				title: '这是商品标题，可能会很长很长很长很长很长很长很长很长',
				sales: '1000',
				date: '2024-01-01'
			}
		}
	},
	onLoad(options) {
		if (options.id) {
			this.goodsId = options.id
		}
	},
	methods: {
		goHome() {
			uni.navigateBack({
				fail: () => {
					uni.switchTab({
						url: '/pages/index/index'
					})
				}
			})
		},
		goCart() {
			uni.showToast({
				title: '购物车功能',
				icon: 'none'
			})
		},
		addToCart() {
			uni.showToast({
				title: '已加入购物车',
				icon: 'success'
			})
		},
		buyNow() {
			uni.showToast({
				title: '立即购买',
				icon: 'none'
			})
		}
	}
}
</script>

<style lang="scss">
.detail-page {
	min-height: 100vh;
	background-color: #F5F5F5;
	padding-bottom: 120rpx;
}

.detail-swiper {
	width: 100%;
	height: 750rpx;
}

.detail-image {
	width: 100%;
	height: 100%;
}

.detail-info {
	background-color: #FFF;
	padding: 30rpx;
	margin-bottom: 20rpx;
}

.price-row {
	display: flex;
	align-items: baseline;
	margin-bottom: 20rpx;
}

.price {
	font-size: 48rpx;
	color: #FF5722;
	font-weight: bold;
}

.original-price {
	font-size: 28rpx;
	color: #999;
	text-decoration: line-through;
	margin-left: 20rpx;
}

.title {
	font-size: 32rpx;
	color: #333;
	line-height: 1.5;
	display: block;
	margin-bottom: 20rpx;
}

.meta-row {
	display: flex;
	justify-content: space-between;
}

.sales,
.date {
	font-size: 26rpx;
	color: #999;
}

.detail-section {
	background-color: #FFF;
	margin-bottom: 20rpx;
}

.section-title {
	padding: 30rpx;
	font-size: 32rpx;
	color: #333;
	font-weight: bold;
	border-bottom: 1px solid #E5E5E5;
}

.section-content {
	padding: 30rpx;
}

.content-image {
	width: 100%;
	display: block;
	margin-bottom: 20rpx;
}

.bottom-bar {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	display: flex;
	background-color: #FFF;
	padding: 20rpx 30rpx;
	border-top: 1px solid #E5E5E5;
}

.bar-left {
	display: flex;
	align-items: center;
}

.bar-icon {
	display: flex;
	flex-direction: column;
	align-items: center;
	margin-right: 40rpx;
	font-size: 32rpx;
}

.icon-text {
	font-size: 20rpx;
	color: #666;
	margin-top: 4rpx;
}

.bar-right {
	flex: 1;
	display: flex;
}

.bar-btn {
	flex: 1;
	margin: 0 10rpx;
	padding: 20rpx 0;
	text-align: center;
	border-radius: 40rpx;
	font-size: 30rpx;
	color: #FFF;
}

.btn-cart {
	background-color: #FF9800;
}

.btn-buy {
	background-color: #2979FF;
}
</style>
