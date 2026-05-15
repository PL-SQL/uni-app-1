<template>
	<view class="list-page">
		<view class="filter-container">
			<view class="filter-item" :class="{ active: sortType === 'default' }" @click="changeSort('default')">
				<text>综合</text>
			</view>
			<view class="filter-item" :class="{ active: sortType === 'price' }" @click="changeSort('price')">
				<text>价格</text>
			</view>
			<view class="filter-item" :class="{ active: sortType === 'sales' }" @click="changeSort('sales')">
				<text>销量</text>
			</view>
			<view class="filter-item" :class="{ active: sortType === 'time' }" @click="changeSort('time')">
				<text>最新</text>
			</view>
		</view>

		<view class="goods-list">
			<view class="goods-item" v-for="(item, index) in goodsList" :key="index" @click="goDetail(item.id)">
				<image class="goods-image" :src="item.image" mode="aspectFill"></image>
				<view class="goods-info">
					<text class="goods-title text-ellipsis-2">{{ item.title }}</text>
					<view class="goods-bottom">
						<text class="goods-price">¥{{ item.price }}</text>
						<view class="goods-right">
							<text class="goods-sales">已售{{ item.sales }}</text>
						</view>
					</view>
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
</template>

<script>
import { createPlaceholder, colors } from '@/utils/placeholder'

export default {
	data() {
		return {
			sortType: 'default',
			goodsList: [],
			page: 1,
			hasMore: true
		}
	},
	onLoad(options) {
		this.loadGoodsData()
	},
	onReachBottom() {
		this.loadMore()
	},
	methods: {
		changeSort(type) {
			this.sortType = type
			this.loadGoodsData()
		},
		loadGoodsData() {
			const mockData = []
			for (let i = 0; i < 10; i++) {
				mockData.push({
					id: i + 1,
					title: `这是第${i + 1}个商品，商品标题可能会很长需要截断显示两行`,
					price: (Math.random() * 100 + 10).toFixed(2),
					sales: Math.floor(Math.random() * 1000),
					image: createPlaceholder(200, 200, colors[i % colors.length])
				})
			}
			this.goodsList = mockData
			this.page = 1
			this.hasMore = true
		},
		loadMore() {
			if (!this.hasMore) return
			const mockData = []
			const startId = this.page * 10 + 1
			for (let i = 0; i < 10; i++) {
				mockData.push({
					id: startId + i,
					title: `这是第${startId + i}个商品，商品标题可能会很长需要截断显示两行`,
					price: (Math.random() * 100 + 10).toFixed(2),
					sales: Math.floor(Math.random() * 1000),
					image: createPlaceholder(200, 200, colors[(startId + i) % colors.length])
				})
			}
			this.goodsList = [...this.goodsList, ...mockData]
			this.page++
			if (this.page > 3) {
				this.hasMore = false
			}
		},
		goDetail(id) {
			uni.navigateTo({
				url: `/pages/detail/detail?id=${id}`
			})
		}
	}
}
</script>

<style lang="scss">
.list-page {
	min-height: 100vh;
	background-color: #F5F5F5;
}

.filter-container {
	display: flex;
	align-items: center;
	background-color: #FFF;
	padding: 20rpx 0;
	border-bottom: 1px solid #E5E5E5;
}

.filter-item {
	flex: 1;
	text-align: center;
	font-size: 28rpx;
	color: #666;
}

.filter-item.active {
	color: #2979FF;
	font-weight: bold;
}

.goods-list {
	padding: 20rpx;
}

.goods-item {
	display: flex;
	background-color: #FFF;
	border-radius: 12rpx;
	padding: 20rpx;
	margin-bottom: 20rpx;
}

.goods-image {
	width: 200rpx;
	height: 200rpx;
	border-radius: 8rpx;
	flex-shrink: 0;
}

.goods-info {
	flex: 1;
	margin-left: 20rpx;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
}

.goods-title {
	font-size: 30rpx;
	color: #333;
	line-height: 1.5;
}

.goods-bottom {
	display: flex;
	align-items: flex-end;
	justify-content: space-between;
}

.goods-price {
	font-size: 36rpx;
	color: #FF5722;
	font-weight: bold;
}

.goods-right {
	display: flex;
	flex-direction: column;
	align-items: flex-end;
}

.goods-sales {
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
